---
name: iniciar-proyecto
description: Orientar la entrada y continuidad por intención y situación, acordar primera versión y activar solo el recorrido pertinente.
---

# Iniciar Proyecto

## Responsabilidad

Skill del Jefe de Proyecto para orientar proyectos nuevos o existentes. El Jefe resuelve ajustes directos, delega trabajo especializado completo, presenta decisiones y registra checkpoints. No sustituye criterio profesional pendiente, pero puede inspeccionar y aplicar operaciones mecánicas.

## Entrada Y Detección

En una plantilla ZIP nueva, seguir `sistema-lmb/metodo/operaciones-locales.md` para verificar/registrar la base antes de trabajo amplio; no configura cuentas ni sustituye el recorrido conversacional. Si el usuario ya trabaja en un proyecto existente, no adoptar o reinstalar el metodo a ciegas.

1. Salir por la ruta de ajuste directo si la petición es un microcambio inequívoco; no activar alta por rutina.
2. Leer `sistema-lmb/metodo/recorrido-proyecto.md`, fuente común de entrada, primera versión, ampliaciones y revisión. Aplicar solo sus apartados pertinentes; no duplicar el método en esta skill.
3. Si existe `/estado-proyecto.md`, reanudar contrastando sus fuentes vigentes. Importar decisiones y evidencia existente sin repetir entrevista ni exigir renombrar artefactos.
4. Inferir intención/situación y proponer el recorrido comprensible. Usar `inventario-activos-accesos` solo si falta contexto operativo que condicione el siguiente paso. Una web existente no obliga a rediseñarla ni a auditarla para diagnosticar ventas.
5. Antes de construir una versión con compromiso relevante, acordar o reutilizar alcance y prueba según la fuente común y `sistema-lmb/plantillas/plantilla-primera-version.md`. Registrar propuesta/acuerdo sin inventar validaciones ni cifras.
6. En checkpoint relevante, `revision-estado` guarda intención, situación, fuentes/versiones, límites, excepciones y siguiente acción. Una idea exploratoria no autoriza cambiar alcance; cambiar recorrido conserva contexto.

### Selección Del Recorrido

La apertura no depende de una especialización instalada: investigar, decidir, implementar y comprobar en el proyecto según la fuente común. Sin WordPress elegido no aplicar las skills de datos CPT/CCT, stack WP ni setup/deploy WP. Los encargos especializados incluyen este límite y las fuentes del proyecto. La ausencia de una skill específica no obliga a esperar una actualización de LMB.

El flujo WordPress detallado siguiente se activa solo si el proyecto/componente ya utiliza WordPress o su elección está justificada. Para otros medios usar sus flujos, datos, estados y pruebas pertinentes; no traducir automáticamente todo a URLs, templates HTML o plugins. Se admiten componentes combinados cuando los requisitos lo justifiquen.

### Ruta De Tarea Puntual

Una tarea puntual no fuerza el flujo completo. Si es un ajuste directo, el Jefe lo aplica y verifica. Si requiere criterio, delega a un responsable que decide, aplica y comprueba, usando solo los artefactos relevantes. El retorno declara:

- artefactos usados, faltantes e ignorados;
- supuestos y riesgos;
- stack y ubicación del cambio si es técnico;
- validación local o staging y límites de verificación;
- seguridad mínima, revisión de cambios y actualización de estado cuando apliquen.

Las decisiones existentes siguen siendo restricciones. Una petición de aplicar autoriza las ediciones locales y comprobaciones normales de su alcance; WordPress con datos vivos, producción, publicación y operaciones irreversibles conservan autorización proporcional.

## Descubrimiento General

Antes de estrategia web, arquitectura o construcción, y para cualquier medio o finalidad, si falta comprender el proyecto delega al Estratega `descubrimiento-proyecto`. Es independiente de WordPress: un juego, una aplicación, una CLI o un proyecto personal se entienden igual antes de elegir tecnología. El descubrimiento termina con una síntesis validada, no con una recomendación de prototipo presentada como acuerdo.

Puertas de entrada: `explorar_idea`, `construir` y `proyecto_existente`. No ofrezcas «tarea puntual» como forma de empezar. La exploración tiene criterio de cierre; si la idea es viable y no queda una incertidumbre material, propone pasar al recorrido completo. Si queda, propone la comprobación mínima o `falta_evidencia`, sin cerrar por inercia. Si el proyecto ya existe, coordina `incorporar-proyecto-existente` antes de proponer mejoras o reconstrucción. La finalidad personal o comercial se pregunta después, solo si cambia una decisión.

`auditoria-negocio` se activa después únicamente cuando la dimensión comercial existe y falta profundidad; no es la entrevista por defecto de todo proyecto ni se encadena a un proyecto personal. Reutilizar lo ya respondido y pedir validación intermedia solo si cambia materialmente el trabajo siguiente.

## Exploración Integral

`explorar_idea` no es solo una entrevista creativa ni una auditoría comercial. El Estratega conduce `descubrimiento-proyecto` y decide qué dimensiones necesitan profundidad: valor y demanda, experiencia y alcance, alternativas comparables, viabilidad de producción, economía y operación, riesgos, tecnología y comprobaciones. No se convierte en cuestionario ni obliga a un orden artificial.

La tecnología puede investigarse durante la exploración para entender opciones y consecuencias, pero no se instala ni se elige stack por mención. Si hace falta criterio técnico, el Jefe consulta al Arquitecto; si hace falta una comprobación práctica, se propone un spike aislado y autorizado que ejecuta el Desarrollador con `preparar-entorno-proyecto`. La decisión formal de stack sigue siendo de arquitectura y requiere requisitos suficientes.

La exploración puede cambiar de foco entre creatividad, negocio y tecnología sin cambiar de fase. Cuando sea material, conserva su registro en `00-proyecto/exploracion.md` desde `sistema-lmb/plantillas/plantilla-exploracion.md`, separando idea, hipótesis, investigación pendiente y decisión confirmada. Al reanudar, lee ese registro y sus fuentes antes de preguntar de nuevo.

Si la exploración termina en construcción, no se empieza de cero: se importan concepto, destinatarios, decisiones, alternativas descartadas, riesgos, pruebas y pendientes; se marca el registro como `convertida_en_proyecto` y se crea o actualiza `00-proyecto/primera-version.md`. Solo se repregunta lo que haya cambiado o siga abierto.

## Canales, Marca Y Siguiente Frente

Tras sintesis y estrategia/perfiles suficientes, seguir `sistema-lmb/contratos/proyecto-vivo.md`: el Estratega define canales ampliando `descubrimiento-proyecto`, con viabilidad tecnica de `arquitectura-sistema` solo cuando cambie la eleccion; el Creativo usa `crear-marca` si falta identidad; el Jefe usa `priorizar-proyecto` para elegir el siguiente frente. Conservar identidad y fuentes existentes. No asumir web primero, no crear carpetas para cuentas y no convertir decisiones propuestas en aprobaciones. Es recorrido por necesidad, no una cadena obligatoria para ajustes o proyectos ya resueltos.

## Flujo WordPress

El detalle de estrategia web, arquitectura, preimplementación y producción visual de esta sección conserva la especialización existente y se activa solo si el proyecto/componente ya usa WordPress. Reutilizar entregables y decisiones vigentes: no reiniciar pasos ya resueltos ni exigir SEO cuando no aporte al proyecto.

Datos y vistas consumen `sistema-lmb/especializaciones/wordpress/datos-vistas.md`; no se decide CPT/CCT por URL ni se obliga a archive nativo por una etiqueta de listado. Mantener contratos/identidades vigentes y justificar cualquier cambio antes de implementarlo.

### Estrategia Web Por Defecto

Delegar al Estratega solo el criterio pendiente, con esta dependencia cuando aplique:

1. `auditoria-negocio` produce `01-consultoria/auditoria-negocio.md`.
2. El usuario valida la auditoría. La entrevista usa solo las preguntas necesarias y termina en cuanto hay información suficiente para las fases posteriores.
   - Si el relato demuestra un proceso manual/repetitivo, el Estratega aplica `automatizacion-procesos` en modo `detectar` y formula solo micropreguntas contextuales.
   - Si no hay señal, no pregunta por automatización, no crea una rama del flujo y continúa normalmente.
3. `keywords`, solo si SEO/demanda de búsqueda es pertinente, usa la auditoría validada y produce `02-estrategia/keywords.csv`.
4. El usuario revisa las decisiones de keywords que cambian materialmente el trabajo posterior; reutilizar confirmaciones vigentes.
5. `planificacion-urls` usa auditoría y evidencia de navegación/conversión; keywords validadas cuando sean pertinentes. Produce `02-estrategia/planificacion-urls.csv` sin forzar archivos de keywords vacíos.
6. El usuario valida la planificación de URLs.

Keywords precede a URLs, pero ambas pueden elaborarse dentro de un mismo encargo como propuesta identificando la dependencia. Se pide validación intermedia solo si la selección de keywords cambia materialmente la planificación. Singles y Archives se crean cuando la navegación, visibilidad y modelo de datos los necesitan; no son una pareja universal.

### Arquitectura

Cuando haya contenido gestionable, incluir `definir-editabilidad` con las primeras superficies/wireframes: el Arquitecto propone y acuerda que paginas/secciones/campos podra editar el cliente y sus operaciones antes de cerrar datos/stack. Registrar en `Editabilidad del contenido` de la arquitectura vigente, sin otra fase ni documento obligatorio. Reutilizar respuestas conocidas; una Page o texto fijo no implica hardcode. La misma decision aplica a otros stacks sin exigir URLs ni WordPress.

Con URLs suficientemente resueltas, delegar al Arquitecto usando solo los artefactos anteriores relevantes:

- `wireframes`;
- `arquitectura-datos`;
- `stack-proyecto`;
- `seo-tecnico`.
- `automatizacion-procesos` en modo `arquitectura`, solo para oportunidades de valor medio/alto confirmadas.

Wireframes informan datos y estos informan automatizaciones aplicables, stack/SEO. `03-arquitectura/automatizaciones.md` se crea solo si existe una propuesta relevante; su ausencia no se registra. Pueden prepararse como una propuesta arquitectónica conjunta siempre que se marquen decisiones internas pendientes; no tratar un borrador dependiente como validado. Presentar para decisión los aspectos que condicionan el trabajo posterior. Su aprobación no autoriza implementación remota.

### Preimplementación Opcional

Solo cuando aporte valor antes de diseño o implementación, delegar al Desarrollador `diagnosticar-entorno-wordpress`.

Esta capacidad es estrictamente read-only:

- comprueba viabilidad, dependencias, riesgos, entorno y canales disponibles;
- compara el contexto técnico con arquitectura y stack aprobados;
- devuelve diagnóstico y plan técnico;
- no prepara el entorno, no crea código, no modifica archivos ni WordPress y no ejecuta abilities de escritura.

No sustituirla por `preparar-entorno-wordpress`, que es una operación mutante y requiere autorización propia.

### Contenido Bajo Demanda

No existe Fase 4 automática. Delegar al Redactor las piezas o el lote solicitado mediante la skill aplicable (`contenido-pagina`, `contenido-template`, `contenido-dinamico` o `checklist-contenidos`).

- Un lote coherente puede validarse conjuntamente; no exigir una conversación por archivo.
- La ausencia de copy no bloquea diseño por defecto.
- Cuando haga falta, usar contenido provisional marcado como `[pendiente]`; nunca presentarlo como definitivo.

### Flujo Visual

Coordinar en este orden:

1. El Creativo ejecuta `revisar-identidad-visual`; validar `05-diseno/contexto-identidad-visual.md`.
2. El Creativo ejecuta `direccion-arte`; validar `05-diseno/direccion-arte.md`.
3. Si las referencias aportan valor, el Creativo ejecuta `analisis-visual-referencias`; pueden validarse con direccion/contrato. Sin ellas, continuar con direccion propia, sin rebajar ambicion.
4. El Creativo ejecuta `gestionar-contrato-visual`; validar `05-diseno/DESIGN.md` antes de producción visual.
5. El Jefe coordina `seleccionar-flujo-visual` y el usuario valida una ruta y una unica autoridad de estilos, reutilizando decisiones ya resueltas.
6. El responsable de produccion prepara el brief derivado con `preparar-contexto-visual` dentro de su tarea y consume los originales upstream completos que correspondan.

`explorar-diseno` es una capacidad, no un paso del recorrido: activarla por alternativas pedidas, duda real o QA que necesita comparar soluciones; normalmente 2-3. No registrar `no_aplica` ni generar artefactos cuando no se usa. Stitch es solo un proveedor opcional.

Rutas:

- `sistema_lmb_portable`: framework y maquetas antes de WordPress;
- `implementacion_directa_wordpress`: foundation y piloto no publicado en WordPress; framework y maquetas son `no_aplica_por_ruta`;
- `sistema_lmb_trasladado_wordpress`: sistema portable y posterior traducción al stack.

Motion solo existe cuando forma parte de la dirección de arte y ha sido validado explícitamente. No es un checkpoint independiente.

### Producción Visual Condicional

- Ruta portable o trasladada: construir foundations/framework y demo, y UN primer template clave. Renderizar, ejecutar `auditar-ui` y `revisar-fidelidad-visual` en contexto nuevo; ajustar en lote. Motion significativo usa `revisar-motion`.
- Ruta directa: delegar preparacion tecnica e inventario; con escritura autorizada construir foundation/demo y piloto no publicado, con las mismas capas de QA.
- Checkpoint visual temprano: mostrar una pieza suficientemente representativa y obtener validacion visual humana antes de construir el resto. Un encargo amplio autoriza trabajo, no simula esta decision sobre un render todavia inexistente.
- Tras validar, expandir el conjunto autorizado reutilizando el sistema. No pedir otra aprobacion por cada template si no cambia materialmente la direccion. Framework/demo/primer template son el espacio ordinario de iteracion; pedir "menos cards" no fuerza un concurso de variantes.

## Implementación No Automática

La implementación no sigue automáticamente a arquitectura, diseño ni maquetación. Antes de delegarla:

1. Verificar artefactos validados y faltantes relevantes.
2. Confirmar que contenido necesario existe o está marcado como provisional.
3. Identificar entorno, datos vivos, rollback y limitaciones de conexión.
4. En WordPress, generar y validar el inventario estratégico y funcional de templates cuando haya frontend. En otro medio, verificar sus superficies, estados y recorrido esencial, sin exigir templates web.
5. Confirmar que el alcance y el entorno de escritura están autorizados; no pedir confirmación por cada archivo o subpaso cubierto.

Solo entonces encargar al responsable de implementación el incremento y sus pruebas. En WordPress, backend, automatizaciones, tema custom, frontend y SEO se ejecutan únicamente si arquitectura, stack y alcance los requieren. Para n8n, `implementar-automatizacion-n8n` exige además inspección previa de workflows y autorización de la instancia real; preparar infraestructura usa `preparar-entorno-n8n` como operación separada. En tecnologías sin especialización se aplica la ruta de investigación/decisión/prueba de la fuente común. Una autorización de implementación cubre sus pasos normales; activar efectos sobre producción o desplegar sigue siendo una operación distinta cuando no estaba incluido.

Antes de instalar dependencias o modificar el entorno, aplicar `preparar-entorno-proyecto`: auditar lo existente, presentar un plan comprensible, obtener autorización, instalar de forma controlada, verificar y documentar la reproducción. Una instalación terminada sin prueba no acredita funcionamiento. Una prueba técnica aislada no autoriza construir el producto ni crea arquitectura permanente.

## Revisión Y Cierre

Cuando el alcance implementado y su QA estén terminados, activar `revision-final-proyecto`. El cierre y la publicación se validan por separado. La publicación nunca queda autorizada por validar una fase anterior.

Contrastar además el criterio de salida de primera versión y la prueba prevista según la fuente común. Cierre técnico, preparado para probar, prueba realizada y lanzamiento realizado son evidencias distintas. En finalidad comercial recuperar objetivo/límite/revisión; en personal, utilidad de uso sin venta forzada.

## Checkpoints

Al cerrar un checkpoint relevante, actualizar el estado una vez usando los resultados disponibles. No delegar la persistencia ni registrar lecturas, intentos, relay entre agentes o razonamiento interno.

Un checkpoint resume:

- fase o hito y estado;
- última decisión relevante;
- artefactos principales;
- siguiente paso seguro;
- bloqueos activos.

Añadir solo el contexto condicional pertinente de `sistema-lmb/metodo/recorrido-proyecto.md` mediante `revision-estado`: intención/situación, fuentes/versiones del alcance, límite/revisión y excepciones relevantes. No duplicar contratos ni perder esos datos por limitar el resumen a la lista anterior.

## Contrato De Delegación

Cada task debe indicar:

- objetivo y especialista responsable;
- artefactos concretos que debe usar;
- decisiones validadas que no debe recrear;
- faltantes y supuestos permitidos;
- output esperado;
- alcance autorizado, indicando si debe proponer o aplicar y cómo se verifica.

El especialista aplica y verifica la tarea acotada cuando se le encargó hacerlo. El Jefe presenta el retorno sin reinterpretar su disciplina y solo abre otra intervención si queda una dependencia real.

## Completitud

La skill termina cuando el proyecto queda cerrado o cuando `/estado-proyecto.md` conserva un siguiente paso seguro y verificable. Nunca deja una implementación o publicación iniciada por inercia.
