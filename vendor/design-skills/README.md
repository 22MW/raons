# Originales de diseno

Copias completas y sin editar, fuera del CORE y del descubrimiento de skills. Fecha de seleccion: 2026-09-28. No instalar, enlazar ni anadir a `skills.paths`/`skills.urls`. Trabajar siempre desde la raiz del proyecto, no iniciar Kilo/OpenCode dentro de los snapshots. La subruta original `.opencode` de Impeccable no se registra como configuracion del proyecto.

| Paquete | Fuente oficial | Commit | Licencia | Version declarada |
|---|---|---|---|---|
| TasteSkill | https://github.com/Leonxlnx/taste-skill | `ce26fc25c0e5e8cab638f883de62d9a86ee5e45b` | MIT, `taste-skill/LICENSE` | v2 experimental de `design-taste-frontend`, no release estable |
| Emil | https://github.com/emilkowalski/skills | `d16ebe60d09a5ba2afcb7054ede9d0a10c9f6128` | MIT, `emil/LICENSE` | Snapshot por commit; `emilkowalski/skill` redirige al repo plural |
| Impeccable | https://github.com/pbakaus/impeccable | `9d715cc4f5564a990ca8345abfdd5df6dc9b41c8` | Apache-2.0 y `impeccable/NOTICE.md` | Skill 4.4.0; `ENGINE_VERSION` 0.1.6 |

## Integridad

`sources.json` enumera la seleccion exacta y la ruta relativa ORIGINAL de cada archivo. `upstreams.lock.json` registra SHA-256, bytes y blob Git contrastado con el arbol del commit oficial (API, sin usar Git local). Los originales son inmutables; wrappers y notas de compatibilidad estan fuera de los snapshots.

La seleccion incluye Taste principal/redesign, las siete skills Emil solicitadas y sus referencias (mas pick-ui-library condicional), y el paquete Markdown de Impeccable con sus referencias y reviewer fuente original. No incluye scripts de instalacion, hooks ni binarios. Se conserva la clausura de referencias Markdown del paquete, pero eso no habilita sus subcomandos.

```bash
node tools/design-upstreams.mjs verify
node --test tools/tests/design-upstreams.test.mjs tools/tests/design-qa.test.mjs tools/tests/design-integration.test.mjs
```

`verify` es offline: detecta archivos ausentes, extras, symlinks, cambios de bytes y divergencia de receta/lock. No prueba calidad semantica. Un lock nunca se regenera desde archivos editados para legitimar cambios.

## Actualizacion deliberada

1. Guardar ZIP de la version actual (incluidos adaptadores). Revisar diff/changelog, licencias y referencias del commit candidato, no `main` flotante.
2. Cambiar conscientemente el commit/fecha y seleccion en `sources.json` del candidato. Actualizar un upstream no elimina los otros: cada snapshot contiene la seleccion completa de los tres.
3. Descargar a un directorio nuevo, fuera del paquete activo: `node tools/design-upstreams.mjs fetch --output="<directorio-candidato-nuevo>"`. Tambien admite `--root="<receta-candidata>"` si se prepara fuera del CORE. No existe `--upstream` parcial. El fetch sin `--output` solo completa copias ausentes o identicas; rechaza sobreescribir originales distintos.
4. Verificar: `node tools/design-upstreams.mjs verify --root="<directorio-candidato>"`. Comparar archivos cambiados y leerlos completos. Una descarga fallida no reemplaza originales activos; si queda un candidato incompleto por fallo de disco, descartarlo solo tras confirmar que es temporal y volver a generar en otro directorio nuevo.
5. Revisar los adaptadores dependientes segun `sistema-lmb/documentos/operativa/diseno-upstream.md`, incluidos triggers, conflictos, referencias y preflight. Simular sin motion, OPERATE/READ, redesign con marca fijada, variantes y QA sin navegador.
6. Tras aceptar el candidato, sustituir conscientemente las carpetas de originales y su `sources.json`/`upstreams.lock.json` juntas, conservando este README. Retirar solo archivos del snapshot anterior que el nuevo manifiesto ya no incluye. No editar textos originales. Volver a verificar y ejecutar pruebas; rollback al ZIP ante fallo.

No se actualiza al abrir Kilo, invocar un adaptador ni ejecutar QA. Submodules/subtree se descartaron porque el CORE se distribuye como ZIP y este mantenimiento no depende de Git.

## Detector opcional

El detector NO es la skill Markdown. Se ejecuta el engine original `0.1.6`, instalado localmente con los paquetes oficiales `@impeccable/cli-<plataforma>` e integridad npm en `tools/design-qa/package-lock.json`:

```bash
npm ci --prefix tools/design-qa --ignore-scripts
node tools/design-qa.mjs 07-maquetacion/home.html
node tools/design-qa.mjs http://localhost:8080/ -- --viewport 390x844
```

No hay instalacion global, shim de descarga, hooks, sidecar ni actualizacion al ejecutar. Si no esta instalado retorna 3 y la skill declara el limite. El wrapper solo permite `detect --json --no-config` y viewport: 0 sin hallazgos primarios, 2 con hallazgos, 1 fallo. Un 0 no certifica accesibilidad ni fidelidad. Con `--no-config` no se ejecuta la comparacion contra DESIGN de Impeccable; tokens y decisiones LMB se verifican por separado en navegador.

Requisitos: Node compatible con las herramientas (>=22.18), engine para Windows x64, macOS x64/arm64 o Linux x64/arm64. Scans URL necesitan Chrome/Chromium/Edge disponible; no instalarlo a escondidas. PHP/builder sin HTML renderizado necesita URL o export revisable, no afirmar cobertura desde fuente opaca.

La primera prueba con el shim npm `impeccable@4.1.0` resolvio engine 0.1.5 aunque el package.json del repo anuncia 0.1.6; se sustituyo por los binarios directos 0.1.6 para alinear el pin y evitar su fallback de descarga. La version de la skill no demuestra la del engine.

Para actualizar el detector revisar licencia/reglas y cambiar sus cinco versiones exactas, regenerar lock con `npm install --prefix tools/design-qa --ignore-scripts`, ejecutar smoke tests y repetir fixtures renderizados. No distribuir `node_modules`, caches ni datos de prueba.

## Limites

Las licencias de estos archivos no licencian tipografias, fotografias o servicios recomendados. Apache NOTICE se conserva tambien para referencias no activadas. Las preferencias esteticas del autor no son reglas universales LMB. El mapa de invocacion, excepciones y campos derivados esta en la referencia operativa, no se reescribe el original aqui.
