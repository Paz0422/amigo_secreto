# Amigo secreto

Página para sortear el amigo secreto entre varias familias. Evita, en lo posible, que a alguien le toque una persona de su propia familia. No usa servidor, cuentas ni anuncios.

## Publicar en GitHub Pages

1. Entra a [github.com/new](https://github.com/new), ponle un nombre al repositorio (por ejemplo, `amigo-secreto`), déjalo en **Public** y créalo.
2. En el repositorio vacío, toca **uploading an existing file**, arrastra `index.html` y confirma con **Commit changes**.
3. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**; en **Branch** elige `main` y `/ (root)`. Toca **Save**.
4. Espera un par de minutos y recarga. Ahí aparecerá la dirección, del tipo `https://tu-usuario.github.io/amigo-secreto/`.

El repositorio es público, pero no contiene ningún nombre: las familias se escriben en la página y se guardan solo en tu dispositivo.

## Hacer el sorteo

1. Abre la dirección publicada, idealmente en el celular donde tienes WhatsApp. El sorteo real no funciona abriendo el archivo desde tu computador.
2. Anota las familias y toca **Realizar sorteo**.
3. Toca **Compartir por WhatsApp** y elige el grupo familiar. Es un solo link para todos.
4. Cada persona abre el link, elige su nombre en la lista y descubre a quién le tocó. Tú también.

Las familias solo las ves tú: no aparecen en el link. Por eso no puede haber dos personas con el mismo nombre; agrégales un apellido o apodo.

## Cómo funciona

El sorteo se hace una sola vez, completo, cuando tocas **Realizar sorteo**. El link ya lleva todos los resultados cifrados, así que da lo mismo en qué orden o qué día lo abran. Cada persona puede volver a abrirlo y siempre verá lo mismo.

## Cuidados

- **Se basa en la confianza.** El link no sabe quién lo abre, así que alguien podría tocar el nombre de otra persona.
- **Si sorteas de nuevo, borra el link anterior del chat.** Seguiría abriéndose con los resultados viejos. Todos deben ver el mismo código de sorteo.
- **No borres, ocultes ni cambies el nombre del repositorio** hasta después del intercambio, porque el link dejaría de funcionar.

## Probar

- **Ver lo que verán los demás:** botón al final de la página. Muestra lo que aparece al abrir el link, con nombres inventados.
- **Modo prueba:** botón al final de la página. Usa familias inventadas y muestra la tabla completa. Funciona también abriendo el archivo local.
- **Pruebas automáticas:** `node test.js` (Node 20 o superior, sin instalar nada). Prueba el mismo código que está en `index.html`.
