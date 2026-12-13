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

El sorteo se hace una sola vez, completo, cuando tocas **Realizar sorteo**. Queda guardado y cifrado, así que da lo mismo en qué orden o qué día abran el link. Para abrirlo hace falta internet.

Cuando alguien abre su regalo, su nombre queda marcado como **«Ya lo vio»** y aparece desactivado en la lista de los demás. En su propio celular puede volver a verlo cuando quiera.

Tu pantalla muestra quién ya vio su regalo. Si alguien cambió de celular, o su nombre aparece como visto sin haberlo abierto, toca **Desbloquear**. Solo el celular donde hiciste el sorteo puede desbloquear: si borras los datos del navegador, pierdes esa opción.

## Base de datos (Firebase)

La Realtime Database del proyecto `pruebas-a1212` guarda dos cosas:

- **El sorteo cifrado.** La clave para abrirlo va en el link, después del `#`, y esa parte nunca sale del celular: Firebase no puede leer nombres ni resultados.
- **Las marcas de «ya lo vio»**, del tipo «la persona 3 ya abrió su regalo».

Las reglas de seguridad están en `database.rules.json`. Si las cambias, publícalas con:

```
firebase deploy --only database
```

## Cuidados

- **El link no sabe quién lo abre.** Alguien podría abrir el regalo de otra persona; en ese caso, el dueño verá «Ya lo vio» y te avisará para que lo desbloquees.
- **Si sorteas de nuevo, borra el link anterior del chat.** Seguiría abriéndose con los resultados viejos. Todos deben ver el mismo código de sorteo.
- **No borres, ocultes ni cambies el nombre del repositorio** hasta después del intercambio, porque el link dejaría de funcionar.

## Probar

- **Ver lo que verán los demás:** botón al final de la página. Muestra lo que aparece al abrir el link, con nombres inventados.
- **Modo prueba:** botón al final de la página. Usa familias inventadas y muestra la tabla completa. Funciona también abriendo el archivo local.
- **Pruebas automáticas:** `node test.js` (Node 20 o superior, sin instalar nada). Prueba el mismo código que está en `index.html`.
