# El Titanic · Pollería & Chifa — Carta virtual

Landing page estática (HTML + CSS + JS, sin dependencias ni build).

## Ver en local
```
python -m http.server 5510
```
y abrir http://localhost:5510 (o abrir `index.html` directo en el navegador).

## Editar la carta
Todo está en `js/menu-data.js`:
- **Platos y precios**: arreglo `MENU` (carta actualizada con los precios reales).
- **Fotos**: cada plato tiene `img`. Puede ser un id de Unsplash, una foto de Wikimedia con
  `wm("ruta/Archivo.jpg")`, o una foto propia: `img: "assets/img/lomo.jpg"`.
  Lo ideal es reemplazarlas por fotos reales de los platos del local.
- **Categorías y portadas**: `CATEGORIES`. Bebidas usa la vista tipo pizarra (`layout: "list"`) con fotos en `GROUP_IMAGES`.
- **WhatsApp**: `WHATSAPP_NUMBER` (formato 51 + número).

Dirección y horario se editan en `index.html` (sección `#contacto`).

## Pedidos por WhatsApp
- **Horario** (hora de Perú): delivery de 5:30 p. m. a 11:30 p. m.; después solo recojo en local hasta las 12:00 a. m.; luego cerrado. Se cambia en `HORARIO` dentro de `js/menu-data.js`.
- **Validaciones**: el nombre es obligatorio; para delivery se pide la ubicación actual o la dirección escrita.
- Antes de abrir WhatsApp se muestra un resumen para confirmar, y luego la pantalla "¡Pedido listo!".
- Al entrar se muestra un slider de bienvenida (una vez por visita).

## Logo
- `assets/logo-mark.svg` — sello: gallo con cresta de fuego (pollo a la brasa), palitos chinos cruzados (chifa) y olas (guiño al Titanic).
- `assets/logo-full.svg` — versión horizontal con el nombre, para redes, cartas o impresión.
- `assets/logo-navidad.svg` y `assets/logo-full-navidad.svg` — versión navideña (gallo con gorro de Papá Noel), activa en la web.

## Temporada navideña
La decoración (barra superior, luces, esferas, nieve) está al final de `css/styles.css` en el bloque `NAVIDAD`.
Para volver al estilo normal: cambiar los logos `logo-navidad` por `logo-mark` en `index.html` y quitar la barra `xmas-bar`.

## Créditos de fotos
Fotos referenciales de Pexels, Unsplash y Wikimedia Commons (CC BY-SA, requiere mencionar la fuente; ya está en el pie de página).

## Publicar
Web en vivo: **https://polleria-eltitanic.netlify.app** (Netlify, plan gratis).
Para actualizarla (desde esta carpeta, con sesión de Netlify iniciada):
```
npx netlify-cli deploy --prod --dir . --site polleria-eltitanic
```
