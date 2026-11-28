import catalog from './catalog.json';

const ids = new Set(catalog.map(p => p.id));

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

            if (p === '/api/login' && req.method === 'POST') {
                const b = await req.json();

                if (!env.PASSWORD || b.password !== env.PASSWORD)
                    return json({ error: 'Clave incorrecta' }, 401);

                const token = crypto.randomUUID() + crypto.randomUUID();

                await db.prepare(
                    'INSERT INTO sessions VALUES (?,?)'
                ).bind(token, Date.now() + 30 * 86400000).run();

                return json({ ok: true }, 200, {
                    'Set-Cookie': `session=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=2592000`
                });
            }

            const token = req.headers.get('Cookie')
                ?.match(/(?:^|; )session=([^;]+)/)?.[1] || '';

            if (!await db.prepare(
                'SELECT token FROM sessions WHERE token=? AND expires>?'
            ).bind(token, Date.now()).first())
                return json({ error: 'Iniciar sesión' }, 401);

            if (p === '/api/state' && req.method === 'GET') {
                const [s, c, o] = await db.batch([
                    db.prepare('SELECT * FROM stock'),
                    db.prepare('SELECT * FROM cart'),
                    db.prepare('SELECT * FROM pending')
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
                    pending: o.results
                });
            }

            if (p === '/api/history' && req.method === 'GET')
                return json((await db.prepare(
                    'SELECT * FROM movements ORDER BY id DESC LIMIT 5000'
                ).all()).results);

            if (req.method !== 'POST')
                return json({ error: 'Método inválido' }, 405);

            const b = await req.json();

            if (p === '/api/logout') {
                await db.prepare(
                    'DELETE FROM sessions WHERE token=?'
                ).bind(token).run();

                return json({ ok: true }, 200, {
                    'Set-Cookie': 'session=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict'
                });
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

                        if (account?.type === 'Particular') {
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
};b.qty)||b.qty<0||b.qty>1)return json({error:'Referencia inválida'},400);if(b.qty===0)await db.prepare('DELETE FROM cart WHERE id=?').bind(b.id).run();else await db.prepare('INSERT INTO cart VALUES (?,?) ON CONFLICT(id) DO UPDATE SET qty=excluded.qty').bind(b.id,b.qty).run();}
else return json({error:'No encontrado'},404);return json({ok:true});
}catch(e){return json({error:'Error del servidor'},500)}}};
