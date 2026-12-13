# Amigo secreto

Página para sortear el amigo secreto entre varias familias. Evita, en lo posible, que a alguien le toque una persona de su propia familia. No usa servidor, cuentas ni anuncios.

## Publicar en GitHub Pages

1. Entra a [github.com/new](https://github.com/new), ponle un nombre al repositorio (por ejemplo, `amigo-secreto`), déjalo en **Public** y créalo.
2. En el repositorio vacío, toca **uploading an existing file**, arrastra `index.html` y confirma con **Commit changes**.
3. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**; en **Branch** elige `main` y `/ (root)`. Toca **Save**.
4. Espera un par de minutos y recarga. Ahí aparecerá la dirección, del tipo `https://tu-usuario.github.io/amigo-secreto/`.

El repositorio es público, pero no contiene ningún nombre: las familias se escriben en la página y se guardan solo en tu dispositivo.

## Hacer el sorteo

1. Abre la dirección publicada. El sorteo real no funciona abriendo el archivo desde tu computador.
2. Anota las familias, elige quién eres tú y toca **Realizar sorteo**.
3. Toca **Descargar lista de links** y guarda el archivo.
4. Toca **Abrir mi link** para comprobar que funciona.
5. Manda a cada persona su link con **Compartir por WhatsApp** o **Copiar link**.

Conviene hacerlo desde el celular donde tienes WhatsApp.

## Cuidados

- **Quien tenga un link puede ver ese resultado.** No abras los de los demás ni compartas el archivo descargado, y no lo subas a GitHub.
- **Si sorteas de nuevo, manda los links nuevos a todos.** Los anteriores siguen abriéndose. Para saber si alguien tiene uno viejo, compara el código del sorteo.
- **No borres ni cambies el nombre del repositorio** hasta después del intercambio, porque los links dejarían de funcionar.

## Probar

- **Modo prueba:** botón al final de la página. Usa familias inventadas y muestra la tabla completa. Funciona también abriendo el archivo local.
- **Pruebas automáticas:** `node test.js` (Node 20 o superior, sin instalar nada). Prueba el mismo código que está en `index.html`.
