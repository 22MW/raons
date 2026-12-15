// Puente entre actualizar-lmb.sh y el actualizador por huellas del CORE de Kilo.
// Usa siempre las utilidades de la copia maestra (lmb), nunca las del proyecto.
//
//   node scripts/lmb-base.mjs paquete   LMB            comprueba que el CORE de lmb coincide con su manifiesto
//   node scripts/lmb-base.mjs estado    PROYECTO       versión registrada del proyecto (o «sin-base»)
//   node scripts/lmb-base.mjs plan      LMB PROYECTO   qué haría el actualizador (no cambia nada)
//   node scripts/lmb-base.mjs instalar  LMB PROYECTO   aplica el CORE por huellas (para si hay conflictos)
//   node scripts/lmb-base.mjs registrar PROYECTO       registra la base tras una copia completa
//
// Salida: líneas legibles. Código 0 = bien, 3 = conflictos, 1 = error.
import path from 'node:path';
import { leerPaquete } from '../tools/distribucion/paquete-publico.mjs';
import { planificarProyecto, instalarProyecto } from '../tools/distribucion/instalar-proyecto.mjs';
import { leerManifiestoInstalado } from '../tools/distribucion/actualizar.mjs';
import { iniciarProyecto } from '../tools/proyecto-local.mjs';

const [orden, a, b] = process.argv.slice(2);
const abs = (p) => path.resolve(p);

function resumen(acciones) {
  const cuenta = {};
  for (const { tipo } of acciones) cuenta[tipo] = (cuenta[tipo] ?? 0) + 1;
  return ['añadir', 'actualizar', 'eliminar', 'conservar', 'intacto', 'conflicto']
    .filter((t) => cuenta[t]).map((t) => `${t}: ${cuenta[t]}`).join(' · ') || 'sin cambios';
}

try {
  if (orden === 'paquete' && a) {
    const { manifest } = await leerPaquete(abs(a));
    console.log(`Paquete ${manifest.version}: ${manifest.files.length} archivos coinciden con sus huellas.`);
  } else if (orden === 'estado' && a) {
    const base = await leerManifiestoInstalado(abs(a));
    console.log(base ? base.version : 'sin-base');
  } else if (orden === 'plan' && a && b) {
    const r = await planificarProyecto({ sistema: abs(a), proyecto: abs(b) });
    console.log(`CORE por huellas: ${r.versionInstalada} → ${r.versionDisponible} (${resumen(r.acciones)})`);
    const conflictos = r.acciones.filter((x) => x.tipo === 'conflicto');
    for (const c of conflictos) console.log(`  CONFLICTO ${c.path}`);
    if (conflictos.length) process.exitCode = 3;
  } else if (orden === 'instalar' && a && b) {
    const r = await instalarProyecto({ sistema: abs(a), proyecto: abs(b) });
    if (r.status !== 'ok') {
      console.log('No se ha aplicado nada del CORE: hay conflictos.');
      for (const c of r.conflictos) console.log(`  CONFLICTO ${c}`);
      process.exitCode = 3;
    } else {
      console.log(`CORE ${r.version} aplicado por huellas: ${r.aplicados.length} archivos cambiados, ${r.conservados.length} ediciones locales conservadas.`);
      if (r.backupDir) console.log(`Respaldo del actualizador: ${r.backupDir}`);
    }
  } else if (orden === 'registrar' && a) {
    const r = await iniciarProyecto({ workspace: abs(a) });
    console.log(r.initialized ? `Base ${r.version} registrada en .lmb/manifiesto-instalado.json.` : `Ya tenía base registrada (${r.version}); se conserva.`);
  } else {
    console.error('Uso: lmb-base.mjs paquete LMB | estado PROYECTO | plan LMB PROYECTO | instalar LMB PROYECTO | registrar PROYECTO');
    process.exitCode = 1;
  }
} catch (error) {
  console.error(`ERROR: ${error.message}`);
  process.exitCode = error.code === 'conflict' ? 3 : 1;
}
