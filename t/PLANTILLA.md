# Tarjetas de visita online — cómo añadir un comercial nuevo

Cada tarjeta es una carpeta con un único `index.html` autocontenido (HTML + CSS + JS inline, sin dependencias externas salvo Google Fonts). El QR se genera solo en el navegador a partir de la URL de la tarjeta.

## Pasos

1. **Copia una carpeta existente** con el nombre (slug) del comercial, en minúsculas y sin espacios:

   ```bash
   cp -r t/jonan t/maria
   ```

2. **Edita las 4 constantes** del bloque `CONFIG` al principio del `<script>` de `t/maria/index.html`:

   ```js
   const NOMBRE = 'María';     // nombre visible y de la vCard
   const CARGO  = 'Comercial'; // cargo en la vCard
   const PHONE  = '';          // ej. '+34 600 000 000' — VACÍO = la vCard no lleva teléfono. NUNCA inventar.
   const SLUG   = 'maria';     // debe coincidir con el nombre de la carpeta (define la URL del QR)
   ```

3. **Buscar-reemplazar el nombre en el HTML** (aparece en sitios visibles sin JS y en los meta):
   - `<title>`, `meta description`, `og:title`, `og:description`, `og:url` (cambia `/t/jonan/` por `/t/maria/`)
   - el `<h1>` y el `<p class="cargo">`
   - el número de tarjeta del encabezado (`Tarjeta · Nº 03`, correlativo)

   Atajo: `sed -i 's/Jonan/María/g; s|/t/jonan/|/t/maria/|g' t/maria/index.html` y repasar el cargo a mano.

4. **Publica** (commit + deploy a Pages). La tarjeta queda en `https://ggelcano-web.pages.dev/t/maria/` y el QR apunta ahí automáticamente.

## Notas

- El botón **Guardar contacto** descarga `maria-ggelcano.vcf` (vCard 3.0) generada en el navegador; el teléfono solo se incluye si `PHONE` no está vacío.
- Email de los comerciales: `comercialesggelcano@gmail.com` (constante `EMAIL`). La tarjeta del CEO usa `accounting@ggelcano.com`.
- **No tocar** `index.html` de la raíz ni `assets/logo.svg`: la tarjeta los referencia con rutas relativas (`../../assets/`).
- Numeración actual: Nº 01 Sergio (CEO) · Nº 02 Jonan (Comercial).
