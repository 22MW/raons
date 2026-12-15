# WordPress: criterio de datos y vistas

Fuente especializada, no metodo universal. Se activa solo para un componente WordPress existente o elegido con motivo. El metodo comun define resultado, flujos y entidades antes de elegir tecnologia. Aqui se decide su traduccion WordPress; no se cambia el stack, una estructura existente o permisos de produccion por leer esta referencia.

## WP-D1. Entidad y responsable antes de almacenamiento

Contexto: contenido repetible, registros operativos, relaciones o integraciones. Identificar que representa cada entidad, quien la edita/consulta, su ciclo de vida, volumen y consultas necesarias. Una entidad puede existir fuera del mapa de URLs; una intencion SEO puede cubrirse sin crear entidad nueva.

Preferir reutilizar al responsable existente: posts/pages/users/terms/options o recursos del plugin ya elegido cuando cubran el caso. No crear CPT/CCT por cada concepto ni otra tabla/Sheet para alimentar una automatizacion. Excepcion: un registro con significado/vida propios que el responsable no representa; justificar relacion, fuente canonica, permisos y mantenimiento.

Si WooCommerce es dueno de pedidos, stock o estados de compra, consumir sus interfaces publicas verificadas y comprobar HPOS cuando aplique. No tratar todos los pedidos como posts ni crear otro CPT/CCT pedido por un ejemplo generico. Registrar versiones/compatibilidad; no cambiar almacenamiento, activar sincronizacion ni hacer SQL interno como paso implicito de arquitectura.

## WP-D2. CPT, CCT y datos locales

La decision preferida depende del uso, no de publico/privado ni de tener URL:

| Necesidad demostrada | Opcion a valorar | Motivo y comprobacion que puede cambiarla |
|---|---|---|
| Edicion editorial, autores, revisiones, estados de publicacion o integraciones que esperan posts | Post type existente o CPT si el modelo lo requiere | Conserva comportamiento editorial e integraciones, tambien si no hay URL publica; comprobar supports, acceso y consumidores |
| Registro operativo independiente que no necesita comportamiento editorial de WP | CCT si JetEngine ya encaja en el stack; otra estructura apropiada si no | Separar datos operativos puede ser adecuado; contrastar consultas, relaciones, import/export, capacidades, backup y mantenimiento antes de elegir |
| Dato de una unica pieza o ajuste global sin identidad/consulta independiente | Campo/repetidor o configuracion apropiada del recurso existente | No promover a entidad por costumbre; separar si necesita reutilizacion, filtros, relaciones o ciclo de vida propios |
| Datos gestionados por plugin especializado | Recurso/API del responsable | No sustituir un dominio completo por CPT/CCT para facilitar un formulario o informe |

Conservar CPT editorial privado si autores/revisiones o integraciones lo justifican. Dar acceso a un organizador no implica hacer publico ni migrar a CPT. Tener URL tampoco obliga a CPT puro: JetEngine documenta CCT con post asociado para Single; si se propone, justificar la necesidad y definir que dato es canonico, sincronizacion y permisos. No duplicar edicion independiente del mismo campo.

FAQs, testimonios, bloques y datos internos no son una lista automatica de CCT. Valorar campos/repetidores, CPT o CCT segun edicion, reutilizacion, consultas y responsabilidad real. Tampoco elegir CPT porque algo sea central al negocio. Volumen/rendimiento son criterios a comprobar con consultas y entorno representativos, no promesas universales de que tabla separada siempre sera mas rapida.

## WP-E1. Editabilidad: propietarios y nativos

Consumir el contrato de `definir-editabilidad` en la arquitectura vigente. Antes de crear campos, reutilizar nativos semantica y funcionalmente adecuados, recursos del plugin responsable y campos/repetidores del recurso existente. Crear una entidad nueva solo cuando identidad/ciclo de vida, consultas o reutilizacion lo justifiquen; no por seccion ni por necesitar un formulario.

Para campos adicionales, detectar el gestor aprobado/activo del componente y revisar grupos, asociaciones y modulos existentes: con JetEngine, campos de JetEngine; con ACF, campos de ACF; con otro gestor, su modelo e interfaz. Conservar tipos, grupos, repetidores y convenciones del gestor, no crear meta boxes/campos custom paralelos porque resulten mas faciles de programar. Si conviven gestores, conservar el responsable del recurso y resolver ambiguedades antes de crear otro esquema. Esta prioridad no duplica campos nativos ni datos de WooCommerce.

Registrar gestor de campos y canal de implementacion como decisiones distintas. Recomendar MCP JetEngine para sus recursos o Novamira para WordPress/terceros si su discovery confirma la operacion y schema exactos; no asumir que un MCP general puede crear configuraciones JetEngine/ACF. Leer `sistema-lmb/documentos/operativa/mcp-jetengine.md` o `sistema-lmb/documentos/operativa/mcp-novamira.md` segun el canal pertinente, sin conectar ni instalar por rutina.

No disponer de MCP no autoriza sustituir el gestor: buscar API publica, SDK/CLI oficial o configuracion manual documentada del mismo plugin, segun cobertura verificada. Si no hay canal automatico, entregar pasos manuales y limite, no fingir ejecucion ni escribir tablas/metadata internas para simular definiciones del plugin. Codigo de integracion mediante API publica del gestor, si se justifica y autoriza, conserva sus campos y no es un sistema paralelo; no confundirlo con registrar campos propios independientes.

Solo sin gestor adecuado y sin elegir incorporar uno, o con excepcion explicitamente justificada/acordada, valorar campos mediante APIs nativas WordPress e interfaz de backend en plugin propio, con validacion, permisos, persistencia y render comprobables. No basta anadir metadatos por codigo sin interfaz editorial; no instalar plugins ni cambiar stack por faltar un canal.

- Nativos: `post_title`, `post_content`, `post_excerpt` e imagen destacada/medios cuando encajen. En tema PHP, `the_title()`, `the_content()` y `the_excerpt()` son render, no campos personalizados; usarlos en contexto o equivalentes verificados del stack. El texto largo puede ir en el cuerpo nativo sin meter todo el layout en el editor. No forzar un titulo de seccion al titulo de pagina; comprobar supports del recurso.
- WooCommerce: nombre, descripciones, precio, stock y demas datos conservan su recurso y objetos/APIs publicos verificados, no meta interna ni duplicados editoriales. Cambiar precios reales requiere alcance/autorizacion del entorno.
- Global/compartido entre muchas paginas: habitualmente campos de una option page del stack aprobado. Precisar grupo, almacenamiento/API y consumidores; option page es la interfaz, no un formato interno universal. Esta regla no elige proveedor.
- Post/pagina: campos del objeto concreto. En CPT, el grupo puede aplicarse al tipo, pero los valores son independientes por registro, no un dato unico para todos los posts.
- Taxonomia: campos del termino concreto; distinguir el grupo aplicable a una taxonomia de los valores de cada termino.
- Usuario: campos del perfil/usuario responsable, por ejemplo en directorios, con permisos por identidad/campo, no administracion por defecto.
- Otros recursos del stack: conservar responsabilidad, relaciones e interfaces publicas; esta lista no limita los propietarios posibles ni convierte todo en post meta.

Un producto, termino o usuario mostrado en muchas paginas conserva su propietario; no duplicarlo en options por repetir su render. Distinguir valor por objeto, global, defecto y excepcion local; definir precedencia solo si esa necesidad existe. Galeria/media para medios y repetidor con subcampos para conjuntos locales cuando encajen; aplicar WP-D2 si necesitan entidad propia. Referenciar el schema existente desde el contrato, no duplicarlo.

Definir interfaz editorial, tipos/operaciones/limites, vacios y consumidores. Mantener layout/estilos en templates; rich text acotado si procede, no builder ni HTML/CSS/JS arbitrario para mantener el contenido. Verificar supports, capacidades de edicion, contexto/ID de lecturas y acceso WP-A1 antes de prometer restriccion por campo. Ocultar menus o controles no protege otras vias. Comprobar cambio/guardado/recarga/render, alcance global/local y negativos de permisos; un schema creado no demuestra edicion funcional.

## WP-V1. Vista, ruta y recurso nativo

Decidir por separado: listado, detalle, acceso, URL/indexacion y mecanismo de render. Una coleccion puede vivir en Page con query/listing, archive nativo o interfaz restringida; un registro puede tener detalle sin listado, listado sin detalle o ninguna vista propia. La seleccion del tema/builder y condiciones reales determina implementacion, no el nombre del archivo de copy.

El CSV mantiene `url,tipo,perfil_audiencia,objetivo,keywords,requisitos_conversion,cta` y las etiquetas existentes `Home`, `Page`, `Single:[Entidad]`, `Archive:[Entidad]`. En una propuesta esas etiquetas identifican funcion/agrupacion; no crean CPT ni fijan por si solas `has_archive` o un archivo PHP. En un proyecto existente conservar su interpretacion implementada hasta una decision explicita; no reinterpretar/migrar rutas automaticamente.

La arquitectura anota el mapeo concreto: vista requerida, recurso, ruta, consulta/condicion y render elegido, con dudas pendientes. Si una etiqueta heredada sugiere Archive pero se propone Page con query, explicitar discrepancia y resolverla antes de implementar, sin cambiar la gramatica del CSV. Los documentos `archive-*`/`single-*` siguen siendo convenciones editoriales, no instrucciones para registrar recursos nativos.

En CPT, el campo existente `Archive: si/no` se refiere a archive nativo; no sustituye anotar si hay listado en otra superficie. `Single: si/no` indica detalle requerido en ese modelo, sin asegurar por si solo acceso, indexacion o plantilla funcional. Separar ambos de configuracion exacta de rewrite, public/queryable y capacidades. `Archive:Post` expresa listado de blog: comprobar configuracion de portada/entradas, no inferir un CPT ni asumir que usa siempre archive.php.

## WP-A1. Acceso y cambios

Definir actor y operacion por registro/campo: quien puede ver, crear, editar o eliminar, como se identifica pertenencia, excepciones administrativas y datos sensibles. Ocultar una URL, filtrar un listing o quitar enlaces no protege consultas ni endpoints. Verificar autorizacion del lado responsable y que REST/admin/export no expongan mas de lo acordado. No confundir public, UI de administracion y acceso por usuario.

Ante nueva visibilidad, fecha/estado o destinatario, volver a revisar requisito, consultas, permisos y superficies afectadas. Aclarar semantica de fecha (primera/ultima, hora/zona si importa) sin inventar historial. Mantener almacenamiento/URLs compatibles hasta justificar cambio; versionar alcance si cambia la prueba y no inferir permiso de migracion, escritura, contacto o deploy.

## WP-N1. Nombres: limite tecnico y convencion

WordPress limita la clave de post type a 20 caracteres y admite minusculas alfanumericas, guiones y guiones bajos. No confundir esa clave con etiqueta humana o slug de URL. Evitar nombres reservados/colisiones y conservar identidades aprobadas; comprobar formato/schema del canal que crea cada recurso.

Convencion LMB existente para un proyecto que no tenga otra: nombres descriptivos en singular para tipos, minusculas sin acentos, guion para separar palabras; campos en minusculas con guion bajo. Son convenciones revisables del proyecto, no restricciones universales ni preferencias personales automaticamente atribuidas a Yannick. `curso_especial` es valido para WP aunque no siga la convencion de guion; no renombrar un recurso heredado solo para ajustarlo.

El limite de clave CPT no se atribuye automaticamente a CCT: JetEngine usa su propio recurso/slug/tabla y se contrasta con version/schema real. Un nombre corto puede seguir siendo convencion util, no un limite de WordPress demostrado para ese recurso. No alterar slugs para un MCP ni escribir directamente tablas internas por no encontrar ability.

## Evidencia y entrega

En la arquitectura del proyecto registrar, de forma breve: contexto que activa decision, alternativa elegida y motivo, restricciones/pendientes y prueba que podria cambiarla. Conservar campos/tipos, taxonomias, cardinalidades, consultas/identificadores, fuente y permisos relevantes. Stack/implementacion consumen esa decision; si una representacion fisica provisional no es viable, revisarla contra requisitos antes de imponer plugins o romper el modelo.

Conocimiento experto y convenciones proceden de las skills/referencias locales de arquitectura, URLs y stack; este bloque los clasifica y extrae sin sustituir APIs operativas. Fuentes oficiales consultadas el 21 de octubre de 2026:

- [WordPress register_post_type](https://developer.wordpress.org/reference/functions/register_post_type/): limite/clave, supports, has_archive y separacion de public, UI, consultas y capacidades. Se consulto referencia oficial, no se ejecutaron configuraciones.
- [WordPress Template Hierarchy](https://developer.wordpress.org/themes/classic-themes/basics/template-hierarchy/): resolucion por consulta, Page/Single/Archive y blog home; adaptar al tema/builder real.
- [JetEngine CCT overview](https://crocoblock.com/knowledge-base/features/custom-content-type-overview/): recurso/tabla, CCT con post relacionado, slug y capacidades. No se adopta su ejemplo de pedidos contra el responsable WooCommerce ni sus afirmaciones generales de rendimiento como benchmark local.
- [WooCommerce HPOS](https://developer.woocommerce.com/docs/features/high-performance-order-storage/): almacenamiento de pedidos y tablas autoritativas.
- [WooCommerce HPOS extension recipe book](https://developer.woocommerce.com/docs/features/high-performance-order-storage/recipe-book/): interfaces WooCommerce frente a acceso directo a posts/meta; compatibilidad depende de la extension/version real.

Consulta documental no equivale a instalacion inspeccionada ni integracion probada. Sintaxis/esquemas concretos y capacidades del canal se verifican al implementar. La falta de una ability bloquea esa operacion, no autoriza inventarla ni relajar permisos.
