---
name: gestionar-contrato-visual
description: Mantener 05-diseno/DESIGN.md como contrato visual portable del proyecto, con intencion, reglas operativas y fuentes, independiente de upstream y proveedores.
---

# Gestionar Contrato Visual

## Responsabilidad

Generar, validar, actualizar o marcar desactualizado `05-diseno/DESIGN.md`. No construye framework, templates, globals del stack ni sincronizaciones externas. En un proyecto sin capa visual no se crea por ceremonia; en un medio nativo, breakpoints, contenedores y responsive se condicionan a la plataforma y no se exige representación CSS.

Es propiedad del proyecto: no pertenece a TasteSkill, Emil, Impeccable, Stitch ni al builder. Precede a produccion y se afina solo mediante decisiones validadas, no se sustituye por la extraccion automatica del ultimo render. La narrativa es normativa tanto como los valores explicitos. No requiere copia en la raiz, PRODUCT.md, sidecar ni schema de un proveedor.

## Fuentes por rama

Obligatorias:

- `05-diseno/contexto-identidad-visual.md`, validado
- `05-diseno/direccion-arte.md`, validado

Condicional:

- `05-diseno/referencias-visuales/analisis-visual.md`, solo si se ejecuto esa rama

No exigir el analisis cuando no hay referencias. La exploracion no es dependencia del contrato: puede resolver una duda antes de cerrarlo o probarlo despues. Una propuesta exploratoria no equivale a decision aprobada; consolidar solo la eleccion confirmada. Si altera criterio normativo ya validado, actualizar/versionar la fuente y tramitar cambio de alcance solo cuando sea estructural.

## Contrato operativo

- `contract`: opcional, para decisiones que una integración o automatización necesite modelar.
- Narrativa Markdown: decisiones, intención, personalidad, matices y límites consumibles por personas y agentes.

Las decisiones explícitas son normativas. Si existe `contract`, no puede contradecir la narrativa y solo incluye lo necesario para su consumidor. IDs, abilities, endpoints y estructuras internas del proveedor quedan fuera.

## Contenido estructurado

Incluir solo decisiones definidas por las fuentes:

- roles semanticos de color;
- familias, pesos y roles tipograficos;
- escalas nombradas de tipografia y espaciado;
- rangos fluidos y breakpoints de comportamiento;
- radios y contenedores;
- componentes o patrones exigidos;
- diales visuales neutrales: densidad, grado de variacion y Motion Intent cuando aplica.

No completar huecos con defaults especulativos.

## Narrativa operativa

Mantener un contrato corto que permita construir y revisar, no una enciclopedia. Incluir cuando este definido:

- tesis y personalidad con consecuencias visibles;
- principios de composicion, jerarquia, ritmo, densidad y variacion permitida;
- geometria, materialidad, recursos firma y tratamiento de imagen;
- roles/tokens, estados e interaccion global, temas aprobados y responsive;
- Motion Intent o ausencia de motion significativo, con limites/fallbacks;
- defaults conscientemente rechazados y riesgos de cliche con razon especifica;
- referencias y decisiones aprobadas, distinguibles de inspiracion;
- criterios observables para comparar demo/primer template con la intencion.

Los valores de token se definen una vez; la prosa explica usos, no crea otro valor. La estrategia particular de una superficie queda en su documento de template/piloto, no como prohibicion global. `preparar-contexto-visual` traduce estas decisiones a los inputs upstream, sin cambiar el contrato para encajar un preset.

## Version y estados

- `borrador`: no habilita produccion.
- `validado`: aceptado por el usuario.
- `desactualizado`: cambio validado en una fuente superior.

Identificadores:

- `contract_version`: entero; aumenta en cada cambio normativo validado, estructurado o narrativo.
- `contract_fingerprint`: opcional, solo cuando una integración lo consume y una utilidad determinista implementa la serialización.
- `narrative_digest`: opcional para integridad textual; no prueba equivalencia semántica.

Cambios editoriales sin efecto normativo no aumentan version.

## Huella condicional

Si una integración exige huella, debe aportar schema, serialización, utilidad y pruebas deterministas. Hasta entonces usar `contract_version`, fuentes y comparación estructurada; omitir la huella o marcar `no_aplica`, nunca improvisarla con el modelo.

## Procedimiento

### Generar o actualizar

- Extraer decisiones modelables y matices narrativos.
- Componer `DESIGN.md` con `status: borrador`.
- Registrar en `sources` solo fuentes realmente usadas.
- Calcular huellas solo mediante la utilidad aprobada cuando sean aplicables.

### Validar

- Comprobar estructura y ausencia de contradicciones.
- Verificar que las decisiones obligatorias tienen fuente.
- Si hay huella, ejecutar las pruebas deterministas de su utilidad.
- Presentar el contrato completo para validacion.
- Tras confirmacion, establecer `status: validado` y version correspondiente.

### Cambiar

- Incrementar version por cambio normativo validado.
- Actualizar fecha, fuentes y huellas.
- Si cambia una fuente superior, marcar `desactualizado` y propagar mediante `cambio-alcance` a consumidores afectados.

## Bloqueos

- Contradiccion entre narrativa y `contract`.
- Estructura requerida por una integración inválida o desconocida.
- Decision que una integracion activa necesita modelar sin representacion compatible; bloquear solo esa sincronizacion.
- Fuente requerida sin validar.
- Afirmación de equivalencia sin revisión de decisiones y narrativa.
