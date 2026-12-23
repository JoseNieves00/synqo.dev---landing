// Mini constructor: npm run nuevo
import { createInterface } from 'node:readline';
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';

const rl = createInterface({ input: process.stdin, output: process.stdout });
const lineas = rl[Symbol.asyncIterator]();
const preguntar = async (texto) => {
  process.stdout.write(texto);
  const { value, done } = await lineas.next();
  if (done) throw new Error('Cancelado: no se creó nada.');
  return value.trim();
};
const obligatorio = async (texto) => {
  let v = '';
  while (!v) v = await preguntar(texto);
  return v;
};
const si = async (texto) => /^s/i.test(await preguntar(`${texto} (s/n): `));

try {
  const tipo = /^pro(y|j)/i.test(await obligatorio('¿Producto o proyecto? ')) ? 'proyectos' : 'productos';
  const nombre = await obligatorio('Nombre: ');
  const slug = nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) throw new Error('El nombre necesita letras o números.');
  const archivo = `src/content/${tipo}/${slug}.json`;
  if (existsSync(archivo)) throw new Error(`Ya existe ${archivo}. Edítalo directamente.`);

  const datos = { nombre, resumen: await obligatorio('Resumen en una frase: ') };

  if (tipo === 'productos') {
    const situacion = await preguntar('Qué le pasa al cliente que lo necesita (Enter para omitir): ');
    if (situacion) datos.situacion = situacion;
    datos.incluye = (await preguntar('Qué incluye (separa con ;): ')).split(';').map((s) => s.trim()).filter(Boolean);
    const foto = await preguntar('Imagen dentro de public/ (ej. producto.webp, o Enter): ');
    if (foto) datos.imagen = `/${foto}`;
    const precio = await preguntar('Precio "desde" (Enter para no mostrarlo): ');
    if (precio) datos.precioDesde = precio;
  } else {
    let enlace = await preguntar('Enlace del sitio (Enter si no hay): ');
    if (enlace) {
      if (!/^https?:\/\//i.test(enlace)) enlace = `https://${enlace}`;
      datos.enlace = new URL(enlace).href;
    }
    const imagen = await preguntar('Imagen dentro de public/proyectos/ (ej. sitio.webp, o Enter): ');
    if (imagen) datos.imagen = `/proyectos/${imagen}`;
    datos.autorizado = await si('¿El cliente autorizó mostrarlo?');
  }

  datos.publicado = await si('¿Publicarlo ya?');
  mkdirSync(`src/content/${tipo}`, { recursive: true });
  writeFileSync(archivo, JSON.stringify(datos, null, 2) + '\n');
  console.log(`\nCreado ${archivo}`);
  if (tipo === 'proyectos' && datos.publicado && !datos.autorizado) {
    console.log('No se mostrará hasta que "autorizado" sea true.');
  }
} catch (e) {
  console.error(`\n${e.message}`);
  process.exitCode = 1;
} finally {
  rl.close();
}
