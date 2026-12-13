// Pruebas del sorteo. Uso: node test.js   (Node 20 o superior, sin instalar nada)
// Extrae el bloque <script id="motor"> de index.html, así se prueba el código publicado y no una copia.
"use strict";
const fs = require("fs");
const path = require("path");
const assert = require("assert/strict");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const bloque = html.match(/<script id="motor">([\s\S]*?)<\/script>/);
assert.ok(bloque, "No se encontró el bloque <script id=\"motor\"> en index.html");
const { sortear, validar, hungaro, minimoMismaFamilia, enteroAlAzar, crearLink, descifrarSorteo, leerFragmento, mensajeWhatsApp } =
  new Function(bloque[1] + "\nreturn { sortear, validar, hungaro, minimoMismaFamilia, enteroAlAzar, crearLink, descifrarSorteo, leerFragmento, mensajeWhatsApp };")();

const grupo = tamanos => tamanos.flatMap((t, f) =>
  Array.from({ length: t }, (_, i) => ({ id: f + "-" + i, nombre: "P" + f + "_" + i, familiaId: f, familia: "F" + f })));

// Comprobación propia: no usa validar() ni minimoMismaFamilia() del motor.
function comprobar(tamanos, personas, asignacion) {
  const n = personas.length;
  const g = Math.max(...tamanos);
  const donde = " con familias [" + tamanos + "]";
  assert.equal(asignacion.length, n, "Cantidad de regalos incorrecta" + donde);
  asignacion.forEach((j, i) => assert.notEqual(i, j, "Alguien se sacó a sí mismo" + donde));
  assert.deepEqual([...asignacion].sort((a, b) => a - b), personas.map((_, i) => i), "No todos reciben exactamente uno" + donde);
  const misma = asignacion.filter((j, i) => personas[i].familiaId === personas[j].familiaId).length;
  assert.equal(misma, Math.max(0, 2 * g - n), "No se llegó al mínimo" + donde);
  return misma;
}

const pruebas = [];
const prueba = (nombre, fn) => pruebas.push([nombre, fn]);

const VECES = 2000;
const CONFIGURACIONES = {
  "Familias iguales": [[2, 2], [3, 3, 3], [4, 4, 4, 4], [5, 5, 5]],
  "Familias desiguales": [[5, 3, 2], [6, 4, 3, 2], [2, 1], [4, 3, 1]],
  "Justo en el límite (2g = n)": [[3, 2, 1], [5, 5], [6, 3, 3]],
  "Una familia muy grande": [[8, 2, 1], [10, 1], [12, 3, 2, 1], [20, 2, 2]],
  "Una sola familia": [[3], [7]],
  "Muchas familias de 1 persona": [[1, 1, 1], Array(10).fill(1), Array(25).fill(1)],
};
for (const [tipo, configuraciones] of Object.entries(CONFIGURACIONES)) {
  prueba(tipo, () => configuraciones.map(tamanos => {
    const personas = grupo(tamanos);
    const distintos = new Set();
    let misma;
    for (let v = 0; v < VECES; v++) {
      const asignacion = sortear(personas);
      misma = comprobar(tamanos, personas, asignacion);
      assert.ok(validar(personas, asignacion).ok, "validar() rechazó un sorteo correcto");
      distintos.add(asignacion.join());
    }
    // El mínimo exigido es 2 porque con 3 personas solo existen 2 sorteos posibles.
    assert.ok(distintos.size >= (personas.length > 4 ? 20 : 2), "Los resultados casi no varían con [" + tamanos + "]");
    const texto = tamanos.length > 6 ? tamanos.length + " familias de 1" : "[" + tamanos + "]";
    return "    " + texto + ": " + VECES + " sorteos, " + distintos.size + " distintos, misma familia = " + misma;
  }).join("\n"));
}

prueba("5000 grupos de tamaños al azar", () => {
  for (let v = 0; v < 5000; v++) {
    const tamanos = Array.from({ length: 1 + enteroAlAzar(7) }, () => 1 + enteroAlAzar(9));
    const personas = grupo(tamanos);
    if (personas.length >= 3) comprobar(tamanos, personas, sortear(personas));
  }
});

prueba("La fórmula del mínimo coincide con probar todas las combinaciones (hasta 7 personas)", () => {
  function mejor(personas, i, usados) {
    if (i === personas.length) return 0;
    let menor = Infinity;
    personas.forEach((p, j) => {
      if (j === i || usados & (1 << j)) return;
      menor = Math.min(menor, (p.familiaId === personas[i].familiaId ? 1 : 0) + mejor(personas, i + 1, usados | (1 << j)));
    });
    return menor;
  }
  const particiones = (n, max = n) => n === 0 ? [[]] :
    Array.from({ length: Math.min(n, max) }, (_, k) => k + 1).flatMap(k => particiones(n - k, k).map(r => [k, ...r]));
  let total = 0;
  for (let n = 3; n <= 7; n++) for (const tamanos of particiones(n)) {
    const personas = grupo(tamanos);
    assert.equal(minimoMismaFamilia(personas), mejor(personas, 0, 0), "Fórmula incorrecta con [" + tamanos + "]");
    total++;
  }
  return "    " + total + " combinaciones de familias revisadas";
});

prueba("El azar es parejo: nadie tiene más probabilidad de tocarle a otro", () => {
  const personas = grupo([4, 4, 4]);
  const veces = 24000, esperado = veces / 8;
  const cuenta = personas.map(() => personas.map(() => 0));
  for (let v = 0; v < veces; v++) sortear(personas).forEach((j, i) => cuenta[i][j]++);
  let peor = 0;
  cuenta.forEach((fila, i) => fila.forEach((c, j) => {
    if (personas[i].familiaId !== personas[j].familiaId) peor = Math.max(peor, Math.abs(c - esperado) / esperado);
  }));
  assert.ok(peor < 0.15, "Desviación de " + (peor * 100).toFixed(1) + "%");
  return "    Desviación máxima: " + (peor * 100).toFixed(1) + "%";
});

prueba("El algoritmo húngaro encuentra el costo mínimo con matrices al azar", () => {
  const menor = (c, i = 0, usados = 0) => i === c.length ? 0 :
    Math.min(...c.map((_, j) => usados & (1 << j) ? Infinity : c[i][j] + menor(c, i + 1, usados | (1 << j))));
  for (let v = 0; v < 500; v++) {
    const n = 1 + enteroAlAzar(6);
    const c = Array.from({ length: n }, () => Array.from({ length: n }, () => enteroAlAzar(20)));
    assert.equal(hungaro(c).reduce((s, j, i) => s + c[i][j], 0), menor(c));
  }
});

prueba("La validación rechaza sorteos malos", () => {
  const personas = grupo([2, 2]); // índices 0 y 1 en una familia, 2 y 3 en otra
  assert.equal(validar(personas, [2, 3, 0, 1]).ok, true);
  for (const malo of [[0, 3, 2, 1], [2, 2, 0, 1], [1, 0, 3, 2], [2, 3, 0], [2, 3, 0, 9], [2, 3, 0, undefined]]) {
    assert.equal(validar(personas, malo).ok, false, "Aceptó [" + malo + "]");
  }
  assert.throws(() => sortear(grupo([1, 1])), /al menos 3/);
});

prueba("El link es corto, abre el sorteo correcto y no revela nada", async () => {
  const personas = [["Ana", "Pérez"], ["Maximiliano Ignacio", "Pérez"], ["José 🎅", "Ñandú"], ["Carolina", "Goicoechea"]]
    .map(([nombre, familia], i) => ({ id: String(i), nombre, familiaId: familia, familia }));
  const detalles = { monto: "15000", fecha: "2026-12-24", lugar: "Casa de la abuela" };
  const asignacion = sortear(personas);
  const base = "https://paz0422.github.io/amigo_secreto/";
  const { id, datos, link } = await crearLink(personas, asignacion, detalles, "K7F2", base, "REGISTROxxxxxxxxxxxxx1");
  assert.match(link.slice(base.length), /^#[A-Za-z0-9]{32}$/, "El fragmento debe ser solo letras y números");
  const partes = leerFragmento(new URL(link).hash);
  assert.equal(partes.id, id);
  const sorteo = await descifrarSorteo(datos, partes.clave);
  personas.forEach((p, i) => {
    assert.equal(sorteo.nombres[i], p.nombre);
    assert.equal(sorteo.nombres[sorteo.asignacion[i]], personas[asignacion[i]].nombre);
  });
  assert.deepEqual([sorteo.codigo, sorteo.monto, sorteo.fecha, sorteo.lugar, sorteo.registro],
    ["K7F2", "15000", "2026-12-24", "Casa de la abuela", "REGISTROxxxxxxxxxxxxx1"]);
  const legible = Buffer.from(datos, "base64url").toString("utf8");
  for (const p of personas) {
    assert.ok(!link.includes(p.nombre) && !datos.includes(p.nombre) && !legible.includes(p.nombre), "Se lee un nombre");
    assert.ok(!JSON.stringify(sorteo).includes(p.familia), "La familia viaja en el sorteo");
  }
  const otro = await crearLink(personas, asignacion, detalles, "K7F2", base, "REGISTROxxxxxxxxxxxxx1");
  assert.notEqual(otro.link, link, "El link se repite");
  assert.equal(leerFragmento(new URL(link).hash.slice(0, -3)), null, "Aceptó un link cortado");
  await assert.rejects(descifrarSorteo(datos, otro.link.slice(-22)), "Abrió con una clave equivocada");
  const alterado = datos.slice(0, 40) + (datos[40] === "A" ? "B" : "A") + datos.slice(41);
  await assert.rejects(descifrarSorteo(alterado, partes.clave), "Aceptó datos alterados");
  return "    Largo del link: " + link.length + " caracteres";
});

prueba("El mensaje de WhatsApp termina con el link", () => {
  assert.ok(mensajeWhatsApp("https://x.cl/#a").endsWith(" https://x.cl/#a"));
});

(async () => {
  let fallas = 0;
  for (const [nombre, fn] of pruebas) {
    try {
      const detalle = await fn();
      console.log("✅ " + nombre + (detalle ? "\n" + detalle : ""));
    } catch (error) {
      fallas++;
      console.log("❌ " + nombre + "\n    " + error.message);
    }
  }
  console.log(fallas ? "\n" + fallas + " prueba(s) fallaron." : "\nTodas las pruebas pasaron.");
  process.exitCode = fallas ? 1 : 0;
})();
