# Contrato del proyecto vivo

Fecha: 23 de octubre de 2026. Estado: contrato de fases 1–3; define ubicaciones, canales, marca, prioridades y operacion local por fuentes. Finanzas solo tiene registro manual sensible; no contabilidad, banco o conexion. Editorial y workflows son capacidades documentales bajo demanda, no motores de ejecucion. Fuente de la visión: `docs/evolucion/PLAN-PROYECTO-VIVO.md`.

## Unidad y capas

- **Proyecto**: el negocio o la marca entera. Es la carpeta y la unidad de trabajo.
- **Canales**: web, tienda, app, redes, newsletter. Componentes del proyecto.
- **Marca**: resultado del paso de naming e identidad.
- **Cerebro del proyecto**: la capa de memoria y operación (contexto, exploración, estrategia, marca, finanzas, editorial, workflows, integraciones, decisiones, prioridades y estado).

No hay proyecto «finalizado»: hay construcción y operación sobre el mismo proyecto.

## Estructura

Se conserva lo que ya funciona. Las carpetas nuevas son contenedores de documentos, no fases obligatorias ni scaffolding vacío: se crean cuando su responsable produce el primer artefacto.

| Ruta | Contenido | Autoridad |
|---|---|---|
| `00-proyecto/` | Contexto, exploración de la idea, primera versión/alcance, inventario de activos, auditoría de web existente | Fuente vigente existente |
| `01-consultoria/` | Auditoría de negocio y descubrimiento comercial | Estratega |
| `02-estrategia/` | Keywords, planificación de URLs, decisiones de canal | Estratega |
| `03-arquitectura/` | Flujos, datos, stack, SEO técnico, automatizaciones | Arquitecto |
| `04-contenidos/` | Piezas, plantillas y contenido dinámico | Redactor |
| `05-diseno/` | Identidad, dirección de arte, `DESIGN.md`, marca | Creativo |
| `06-framework/` | Framework visual y motion (web) | Desarrollador |
| `06-implementacion/` | Entorno, integraciones técnicas, despliegue, mantenimiento | Desarrollador |
| `07-maquetacion/` | Maquetas web | Desarrollador |
| `negocio/` | Oferta, finanzas, precios, gastos y operación económica | Estratega |
| `editorial/` | Tono, fichas de canales y piezas por canal (redes, newsletter) | Redactor + Estratega |
| `workflows/` | Secuencias recurrentes del día a día | Jefe + Desarrollador |
| `integraciones/` | Inventario de servicios, propósito, evidencia y límites | Desarrollador |
| `estado/` | Decisiones, prioridades y estado vigente | Jefe |
| `estado-proyecto.md` | Resumen breve y siguiente paso | Jefe |
| `web/`, `tienda/`, `app/`, `panel/` | Canales de código | Desarrollador |

Reglas:

1. **Una carpeta por proyecto.** Los canales de código viven dentro. No se usan junctions, symlinks ni sincronización mágica.
2. **Las cuentas no crean carpeta.** Redes y newsletter son fichas, workflows e integraciones; no son aplicaciones que el sistema construya.
3. **Externo por excepción.** Un canal con repositorio, equipo o despliegue propio puede vivir fuera; se registra por ruta autorizada y se lee con permiso. No se copia su configuración.
4. **Una fuente canónica por campo.** No se duplican oferta, tono, perfiles o decisiones en dos archivos editables.
5. **Sin scaffolding vacío.** Una carpeta nueva no acredita que esa capacidad exista ni que una fase esté aprobada.
6. **Sin migración automática.** Los proyectos existentes siguen funcionando; adoptar una estructura nueva es explícito y revisado.

## Marca, finanzas y operación

- `05-diseno/` conserva identidad, dirección de arte y `DESIGN.md`. El naming y el logo se documentan ahí o en la fuente de marca vigente, no en un nuevo registro paralelo.
- `negocio/` es para oferta, precios, gastos y números. Es información sensible: se lee, no se vuelca en el chat, no se guardan secretos y las propuestas de cambio no son decisiones.
- `editorial/` define tono y fichas por canal. Las piezas concretas pueden vivir en `04-contenidos/` o en el canal correspondiente; no se duplican.
- `workflows/` documenta secuencias de trabajo («producto nuevo → short → web»), no automatizaciones ejecutadas. Automatizar es otra capacidad y requiere autorización.
- `integraciones/` documenta nombre, propósito, permisos y cómo localizar credenciales externas; nunca valores.

## Canales, marca y prioridades

Se reutilizan fuentes adoptadas antes de crear las rutas preferidas siguientes. Si ya existe una fuente para el mismo campo, se conserva y se referencia: no se copia a otro documento editable. Cada artefacto indica version, fuentes y estado de acuerdo (`propuesta`, `acordado` o `pendiente`); un acuerdo de un fixture es simulado, nunca aprobacion humana real.

| Fuente preferida | Autoridad y contenido | Consumidor |
|---|---|---|
| `02-estrategia/canales.md` | Estratega: finalidad, personas y funcion de cada canal, alternativas, orden propuesto/acordado y condicion de revision | Jefe y Arquitecto |
| `05-diseno/marca.md` | Creativo: naming, identidad propia y referencias a los recursos de logo realmente creados, con estado y limites | Direccion de arte, contrato visual y contenido |
| `estado/PRIORIDADES.md` | Jefe: siguiente frente de trabajo, dependencias, diferidos y condicion de revision | Continuidad y responsables del incremento |

### Decidir canales

Tras descubrimiento y estrategia suficientes, el Estratega amplia `descubrimiento-proyecto` para decidir canales. No repite la entrevista ni abre una skill por concepto. Compara normalmente 2-3 combinaciones viables, incluidas alternativas sin web cuando sirvan, con beneficio, esfuerzo/coste, riesgo y una recomendacion. La eleccion comercial no fija stack; una incertidumbre tecnica material se consulta al Arquitecto con `arquitectura-sistema`, que referencia el mismo plan de canales.

El plan registra solo canales relevantes: ID estable, tipo (`codigo` o `cuenta`), funcion, personas/perfiles por referencia, etapa (`previsto`, `activo`, `diferido` o `no_aplicable`), motivo, dependencia y condicion de revision. El estado de acuerdo se distingue de la etapa: `activo` no significa publicado ni autoriza crear cuentas. Una tienda integrada puede ser una funcion de la web, no exige otra carpeta ni duplicar catalogo. Una app personal puede ser el unico canal; web primero no es una regla del sistema.

Las rutas internas de codigo son propuestas hasta implementacion autorizada; las cuentas no crean carpetas. Una excepcion externa requiere ruta registrada y lectura autorizada, sin enlaces. El plan no crea scaffolding, conecta servicios, instala herramientas ni publica.

### Crear marca

`crear-marca` se activa para naming o identidad nuevos, despues de estrategia y perfiles suficientes. Un proyecto personal usa destinatarios suficientes y no exige compradores ficticios. Si la identidad existente sirve, `revisar-identidad-visual` la conserva; no se renombra el negocio por rutina. La marca puede ser provisional o diferirse si no condiciona el incremento.

`marca.md` conserva las decisiones de identidad de origen; `direccion-arte.md` decide su aplicacion al medio y `DESIGN.md` formaliza el contrato operativo, referenciando la marca sin crear otra ficha editable de naming. Un recurso de logo necesita archivo real, procedencia/licencia, estado de propuesta y comprobaciones declaradas. Un brief no es un logo producido; un render no es aprobacion humana ni comprobacion legal de nombre, dominio o marca registrada.

### Elegir siguiente frente

`priorizar-proyecto` compara valor para el resultado, evidencia, dependencias, esfuerzo disponible, coste de demora y riesgo. Elige un frente principal y una accion ejecutable; trabajo paralelo solo si es independiente y hay capacidad. No inventa puntuaciones, plazos o ROI. Si falta una decision bloqueante, resolverla es el siguiente paso, no construir sobre ella.

`PRIORIDADES.md` registra ID estable, canal/tarea por referencia, estado, motivo, dependencias, responsable y criterio de salida/revision. Los diferidos conservan motivo y disparador de revision; una idea no entra automaticamente en el alcance. `estado-proyecto.md` solo resume y referencia la prioridad vigente, no mantiene otra lista editable. Repriorizar no cambia por si solo alcance, precios, permisos ni decisiones aprobadas.

## Panel

La operacion continua se especifica en `sistema-lmb/contratos/operacion-proyecto.md`: reanudar/cerrar, registro manual sensible, workflows e integraciones solo metadata; editorial comparte su propio contrato. Las fuentes se crean por uso real, no al abrir una sesion.

El panel lista las áreas existentes y solo muestra documentos que existen. No crea carpetas, no marca fases y no presenta un área vacía como pendiente. `estado/` y `estado-proyecto.md` aparecen bajo «Estado». Negocio se omite sin escanear su contenido hasta consentimiento explicito temporal y es solo lectura, incluso revelado. Notas comerciales heredadas del contexto se ocultan en las proyecciones publicas y se conservan sin modificarlas al guardar otros campos. Integraciones y editorial son documentos, no conexiones ni publicacion.

## Límites de esta fase

Este contrato no crea la estructura automaticamente ni migra proyectos. Canales, marca, prioridades, editorial y operacion se aplican mediante instrucciones y artefactos bajo demanda, no un motor de ejecucion ni una entrevista certificada. Registro manual y privacidad no son asesoramiento, cifrado del disco o seguridad frente a otro proceso con acceso local. La experiencia completa requiere sus comprobaciones de panel, distribucion y piloto; ningun fixture equivale a aprobacion humana o negocio operativo.
