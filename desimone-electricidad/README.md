# Desimone Electricidad
1. Instalar Node.js LTS y Git. Abrir terminal en esta carpeta.
2. npm install
3. npx wrangler login
4. npx wrangler d1 create desimone-electricidad
5. Copiar database_id devuelto en wrangler.toml, reemplazando REEMPLAZAR_ID.
6. npx wrangler d1 execute desimone-electricidad --remote --file=schema.sql
7. npx wrangler secret put PASSWORD (elegir clave larga y única, no la de Colven).
8. npm run deploy
9. Abrir URL workers.dev devuelta. Compartir solo con personal autorizado. No publicar la clave en GitHub.

El catálogo se incluye en el Worker, no requiere importación adicional. Stock inicialmente desconocido: editar después de contar. Las alertas de reposición aparecen dentro de Inventario al registrar 0, 1 o 2. El filtro Solo productos para pedir muestra los artículos sin pedido pendiente. Registrar conteo inicial antes de agregar o quitar stock. Las fotos oficiales no están en los PDFs: agregar URL HTTPS verificada por artículo. No hay envío automático a Colven ni notificaciones push. Las alertas son internas. Carrito compartido, clave compartida, sesión de 30 días. Para producción conviene Cloudflare Access y usuarios individuales. No subir PDFs originales a repositorio público. Revisar catálogo y probar antes de usar con inventario real. La extracción mantiene filas repetidas y equipos sin código; los IDs dependen de página y posición, no reemplazar catálogo sin migración. No se garantiza disponibilidad continua ni gratuidad fuera de cuotas. 

Carrito: lista de referencias únicas sin cantidades de compra. La cantidad real se registra únicamente después de comprar en ColvenNet; los artículos no comprados permanecen en la lista.

El carrito muestra la misma foto registrada en Inventario; si no existe, muestra Foto pendiente.
