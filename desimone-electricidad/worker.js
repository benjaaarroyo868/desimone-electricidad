import catalog from './catalog.json';

const ids = new Set(catalog.map(p => p.id));
const byId = new Map(catalog.map(p => [p.id,p]));
const isLegacyEquipment = p => ['CALIBRADOR DE NEUMATICOS','PROTECTOR DE MOTORES'].includes(p?.category) && /^EQUIPOS(?:\s*\/|$)/i.test(p.section||'');
const isEquipment = p => ['Vigía Motor','Vigía Neumáticos'].includes(p?.category) || isLegacyEquipment(p);
const isPneumatic = p => p?.category==='Vigía Neumáticos' || (p?.category==='CALIBRADOR DE NEUMATICOS' && isLegacyEquipment(p));
const ensureEquipmentNotes = db => db.prepare("CREATE TABLE IF NOT EXISTS equipment_notes (id TEXT PRIMARY KEY, note TEXT NOT NULL DEFAULT '', variant TEXT NOT NULL DEFAULT '')").run();

const json = (x, status = 200, headers = {}) =>
    Response.json(x, {
        status,
        headers: {
            'Cache-Control': 'no-store',
            ...headers
        }
    });

export default {
    async fetch(req, env) {
        try {
            const u = new URL(req.url);
            const p = u.pathname;
            const db = env.DB;

            if (!p.startsWith('/api/'))
                return env.ASSETS.fetch(req);

            if (req.method === 'POST' &&
                req.headers.get('Origin') !== u.origin)
                return json({ error: 'Origen inválido' }, 403);

            if (p === '/api/state' && req.method === 'GET') {
                await ensureEquipmentNotes(db);
                const [s, c, o, notes] = await db.batch([
                    db.prepare('SELECT * FROM stock'),
                    db.prepare('SELECT * FROM cart'),
                    db.prepare('SELECT * FROM pending'),
                    db.prepare('SELECT id,note,variant FROM equipment_notes')
                ]);

                const [a, custom] = await db.batch([
                    db.prepare('SELECT * FROM accounts ORDER BY name'),
                    db.prepare('SELECT * FROM products')
                ]);

                return json({
                    catalog: [...catalog, ...custom.results],
                    accounts: a.results,
                    stock: s.results,
                    cart: c.results,
                    pending: o.results,
                    equipmentNotes: notes.results
                });
            }

            if (p === '/api/history' && req.method === 'GET')
                return json((await db.prepare(
                    'SELECT * FROM movements ORDER BY id DESC LIMIT 5000'
                ).all()).results);

            if (req.method !== 'POST')
                return json({ error: 'Método inválido' }, 405);

            const b = await req.json();

            // Miguel: voz única de ElevenLabs. Activación explícita y límite global persistente.
            if (p === '/api/miguel-voz') {
                if (env.MIGUEL_VOICE_ENABLED !== 'true' || !env.ELEVENLABS_API_KEY)
                    return json({ error: 'Voz aún no configurada' }, 503);
                const text = typeof b.text === 'string' ? b.text.trim() : '';
                if (!text || text.length > 480) return json({error:'Texto inválido'},400);
                // El contador se reserva antes de llamar al proveedor. No se devuelve si falla.
                // Máximo global de 10 000 caracteres por mes; no es autenticación.
                const month = new Date().toISOString().slice(0,7);
                await db.prepare('CREATE TABLE IF NOT EXISTS miguel_voice_usage (month TEXT PRIMARY KEY, chars INTEGER NOT NULL)').run();
                const reservation = await db.prepare('INSERT INTO miguel_voice_usage(month,chars) VALUES (?,?) ON CONFLICT(month) DO UPDATE SET chars=chars+excluded.chars WHERE chars+excluded.chars<=10000').bind(month,text.length).run();
                if (!reservation.meta.changes) return json({error:'Límite mensual de voz alcanzado'},429);
                const audio = await fetch('https://api.elevenlabs.io/v1/text-to-speech/gBTPbHzRd0ZmV75Z5Zk4?output_format=mp3_44100_128', {
                    method:'POST', headers:{'xi-api-key':env.ELEVENLABS_API_KEY,'Content-Type':'application/json','Accept':'audio/mpeg'},
                    body:JSON.stringify({text,model_id:'eleven_multilingual_v2',voice_settings:{stability:0.45,similarity_boost:0.75}})
                });
                if (!audio.ok) return json({error:'Proveedor de voz no disponible'},502);
                return new Response(audio.body,{headers:{'Content-Type':'audio/mpeg','Cache-Control':'no-store'}});
            }

            if (p === '/api/order') {
                if (!Array.isArray(b.items) ||
                    !b.items.length ||
                    new Set(b.items.map(x => x.id)).size !== b.items.length ||
                    b.items.some(x =>
                        !ids.has(x.id) ||
                        !Number.isSafeInteger(x.qty) ||
                        x.qty < 0 ||
                        x.qty > 1000000))
                    return json({ error: 'Cantidades inválidas' }, 400);

                const statements = [];

                for (const x of b.items) {
                    if (x.qty > 0) {
                        statements.push(
                            db.prepare(
                                'INSERT INTO pending(product,qty) SELECT id,? FROM cart WHERE id=?'
                            ).bind(x.qty, x.id)
                        );

                        statements.push(
                            db.prepare(
                                'DELETE FROM cart WHERE id=?'
                            ).bind(x.id)
                        );
                    }
                }

                if (statements.length)
                    await db.batch(statements);

                return json({ ok: true });
            }

            if (p === '/api/receive') {
                if (!Number.isSafeInteger(b.order))
                    return json({ error: 'Pedido inválido' }, 400);

                await db.batch([
                    db.prepare(
                        'INSERT INTO movements(product,delta) SELECT product,qty FROM pending WHERE id=?'
                    ).bind(b.order),

                    db.prepare(
                        'INSERT INTO stock(id,qty) SELECT product,qty FROM pending WHERE id=? ON CONFLICT(id) DO UPDATE SET qty=COALESCE(stock.qty,0)+excluded.qty'
                    ).bind(b.order),

                    db.prepare(
                        'DELETE FROM pending WHERE id=?'
                    ).bind(b.order)
                ]);

                return json({ ok: true });
            }

            if (p === '/api/account') {
                const name = String(b.name || '').trim();

                if (!name ||
                    name.length > 150 ||
                    name.toLowerCase() === 'taller' ||
                    !['Empresa', 'Particular'].includes(b.type))
                    return json({ error: 'Titular inválido' }, 400);

                await db.prepare(
                    'INSERT INTO accounts(name,type) VALUES (?,?)'
                ).bind(name, b.type).run();

                return json({ ok: true });
            }

            if (p === '/api/product') {
                const code = String(b.code || '').trim().toUpperCase();
                const name = String(b.name || '').trim();
                const category = String(b.category || '').trim();

                if (!code ||
                    !name ||
                    !category ||
                    catalog.some(x => x.code === code) ||
                    code.length > 100 ||
                    name.length > 300)
                    return json({
                        error: 'Producto inválido o duplicado'
                    }, 400);

                const id = crypto.randomUUID();

                await db.prepare(
                    'INSERT INTO products VALUES (?,?,?,?)'
                ).bind(id, code, name, category).run();

                return json({ ok: true, id });
            }

            if (p === '/api/equipment-note') {
                if (typeof b.id !== 'string' || typeof b.note !== 'string' || typeof b.variant !== 'string' || b.note.length > 2000 || !['','C','R','MIXTO'].includes(b.variant))
                    return json({error:'Comentario o tipo inválido'},400);
                const equipment = byId.get(b.id) || await db.prepare('SELECT id,code,category FROM products WHERE id=?').bind(b.id).first();
                if (!isEquipment(equipment)) return json({error:'Equipo inválido'},400);
                const fixed = isPneumatic(equipment) && /\d[RC](?=-\d+$|$)/i.test(String(equipment.code||'').trim());
                if (b.variant && (!isPneumatic(equipment) || fixed))
                    return json({error:'El tipo se determina por el código o no corresponde a este equipo'},400);
                const note = b.note.trim();
                const variant = b.variant;
                await ensureEquipmentNotes(db);
                if (!note && !variant) await db.prepare('DELETE FROM equipment_notes WHERE id=?').bind(b.id).run();
                else await db.prepare('INSERT INTO equipment_notes(id,note,variant) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET note=excluded.note,variant=excluded.variant').bind(b.id,note,variant).run();
                return json({ok:true});
            }

            if (!ids.has(b.id) &&
                !await db.prepare(
                    'SELECT id FROM products WHERE id=?'
                ).bind(b.id).first())
                return json({ error: 'Producto inválido' }, 400);

            if (p === '/api/photo') {
                if (typeof b.photo !== 'string' ||
                    b.photo.length > 500000 ||
                    !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.photo))
                    return json({ error: 'Imagen inválida' }, 400);

                await db.prepare(
                    'INSERT INTO stock(id,photo) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET photo=excluded.photo'
                ).bind(b.id, b.photo).run();
            }

            else if (p === '/api/stock') {
                if (!Number.isSafeInteger(b.qty) ||
                    b.qty < 0 ||
                    b.qty > 1000000)
                    return json({ error: 'Cantidad inválida' }, 400);

                await db.batch([
                    db.prepare(
                        'INSERT INTO movements(product,delta) VALUES (?,?-COALESCE((SELECT qty FROM stock WHERE id=?),0))'
                    ).bind(b.id, b.qty, b.id),

                    db.prepare(
                        'INSERT INTO stock(id,qty) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET qty=excluded.qty'
                    ).bind(b.id, b.qty)
                ]);
            }

            else if (p === '/api/delta') {
                if (!Number.isSafeInteger(b.delta) ||
                    b.delta === 0 ||
                    Math.abs(b.delta) > 1000000)
                    return json({ error: 'Movimiento inválido' }, 400);

                let responsible = null;
                let reason = null;
                let client = null;
                let truck = null;
                let truckType = null;

                if (b.delta < 0) {
                    responsible = b.responsible;
                    reason = b.reason;
                    client = String(b.client || '').trim();
                    truck = String(b.truck || '').trim();
                    truckType = b.truck_type;

                    if (!['Benjamín', 'Cristian', 'Norberto'].includes(responsible) ||
                        ![
                            'Venta consumidor final',
                            'Cuenta corriente',
                            'Camión del taller'
                        ].includes(reason))
                        return json({
                            error: 'Faltan datos del retiro'
                        }, 400);

                    if (reason === 'Camión del taller') {
                        client = 'Taller';
                        truck = null;
                        truckType = null;
                    } else {
                        if (!client)
                            return json({ error: 'Falta cliente' }, 400);

                        const account = reason === 'Cuenta corriente'
                            ? await db.prepare(
                                'SELECT type FROM accounts WHERE name=?'
                            ).bind(client).first()
                            : null;

                        if (reason === 'Cuenta corriente' && !account)
                            return json({
                                error: 'Titular inexistente'
                            }, 400);

                        if (reason === 'Venta consumidor final' || account?.type === 'Particular') {
                            truck = null;
                            truckType = null;
                        } else if (
                            !truck ||
                            !['Patente', 'Número de camión'].includes(truckType)
                        ) {
                            return json({
                                error: 'Falta identificación'
                            }, 400);
                        }
                    }
                }

                const result = await db.batch([
                    db.prepare(
                        'INSERT INTO movements(product,delta,responsible,reason,client,truck,truck_type) SELECT ?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM stock WHERE id=? AND qty IS NOT NULL AND qty+? BETWEEN 0 AND 1000000)'
                    ).bind(
                        b.id,
                        b.delta,
                        responsible,
                        reason,
                        client,
                        truck,
                        truckType,
                        b.id,
                        b.delta
                    ),

                    db.prepare(
                        'UPDATE stock SET qty=qty+? WHERE id=? AND qty+? BETWEEN 0 AND 1000000'
                    ).bind(b.delta, b.id, b.delta)
                ]);

                if (!result[1].meta.changes)
                    return json({
                        error: 'Stock insuficiente o sin contar'
                    }, 409);
            }

            else if (p === '/api/target') {
                if (!Number.isSafeInteger(b.qty) ||
                    b.qty < 1 ||
                    b.qty > 1000000)
                    return json({ error: 'Cantidad inválida' }, 400);

                await db.prepare(
                    'INSERT INTO stock(id,target) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET target=excluded.target'
                ).bind(b.id, b.qty).run();
            }

            else if (p === '/api/cart') {
                if (!Number.isSafeInteger(b.qty) ||
                    b.qty < 0 ||
                    b.qty > 1)
                    return json({ error: 'Referencia inválida' }, 400);

                if (b.qty === 0) {
                    await db.prepare(
                        'DELETE FROM cart WHERE id=?'
                    ).bind(b.id).run();
                } else {
                    await db.prepare(
                        'INSERT INTO cart VALUES (?,?) ON CONFLICT(id) DO UPDATE SET qty=excluded.qty'
                    ).bind(b.id, b.qty).run();
                }
            }

            else {
                return json({ error: 'No encontrado' }, 404);
            }

            return json({ ok: true });

        } catch (e) {
            return json({ error: 'Error del servidor' }, 500);
        }
    }
};
