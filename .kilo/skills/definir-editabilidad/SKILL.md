---
name: definir-editabilidad
description: Acordar que contenido puede editar cada actor sin tocar el diseno, mapearlo a su recurso canonico y definir interfaz, operaciones, limites y verificacion, en proyectos nuevos o existentes y cualquier stack.
---

# Definir Editabilidad

## Responsabilidad Y Activacion

El Arquitecto define el contrato de edicion del contenido; implementarlo corresponde al responsable tecnico del encargo. No redacta el copy, no crea campos ni modifica el producto por ejecutar esta skill.

En una arquitectura con contenido gestionable, activarla proactivamente al conocer las primeras superficies/secciones, junto al primer wireframe y antes de cerrar datos y stack. Tambien ante "haz editable esta seccion" sobre una maqueta o producto existente. Si se pide directamente maquetar y falta esta decision, presentar la propuesta breve antes de dar por cerrada la parte afectada. Un microajuste visual o un producto sin contenido gestionable no activa una entrevista completa.

## Deteccion Continua

La arquitectura inicial es el primer punto de decision, no un cierre definitivo. Reabrir solo la parte afectada cuando wireframes, redaccion, maquetacion, desarrollo o uso de una web ya publicada revelen contenido/componentes nuevos o una peticion de edicion. Cualquier responsable activo puede detectar la necesidad y proponer el desglose; resolver un detalle acotado no exige delegacion mecanica, y una dependencia arquitectonica material requiere ese criterio.

Contrastar la pieza real con el contrato aunque ya exista: pasar de cuerpo unico a cuerpo mas timeline, galeria, slider u otro componente obliga a revisar representacion, interfaz y consumidores, no a conservar todo en `content` por una decision anterior. Separar unidades semanticas editables y colecciones segun contenido y maqueta; conservar el cuerpo nativo donde encaje y no convertir decoracion/layout en campos ni cada parrafo en un campo por rutina.

Si la seccion completa ya esta acordada como editable, mantener esa intencion al desglosar sus componentes y presentar el mapeo sin volver a preguntar por todos los campos. Si el acuerdo cubria solo campos concretos, o cambia alcance, operaciones de lista, permisos o coste material, preguntar solo por la diferencia. Una nueva composicion no revoca un rechazo previo ni autoriza ampliar funciones/diseno por iniciativa propia.

Actualizar la misma fuente arquitectonica y senalar solo los consumidores/pruebas afectados que necesitan revision; no mantener como verificada una implementacion anterior que ya no cubre el nuevo modelo. La autorizacion para aplicar incluye ajustes locales normales del encargo, no una migracion o publicacion implicita en una web operativa.

## Entradas Selectivas

Leer solo el alcance, superficies/wireframes, modelo de datos, contenido y convenciones pertinentes. En un existente, localizar la fuente real y los campos, interfaces y consumidores ya disponibles. Reutilizar decisiones expresas aunque aun no figuren en archivos; no preguntar otra vez ni exigir documentacion completa.

## Acordar Antes De Modelar

1. Identificar que contenido necesita mantenimiento y quien lo hara. Separar texto/medios/datos de layout, estilos, decoracion, comportamiento y valores calculados o transaccionales.
2. Presentar una propuesta corta por pagina, seccion o campo, con recomendacion y coste/dependencia relevante. Solo si falta ese acuerdo, preguntar: "De estas partes, cuales debe poder editar el cliente o responsable del contenido? Puedes elegir paginas, secciones completas o campos concretos". No exigir que el usuario conozca nombres tecnicos. Sin canal para preguntar, presentar la propuesta como pendiente, no inventar respuesta.
3. La seleccion explicita manda: una seccion completa incluye su contenido, no acceso al diseno. Registrar excepciones y lo que permanece fijo para ese actor. No interpretar silencio como rechazo ni hacer todo editable por defecto. Sin respuesta, dejar pendiente la decision y continuar solo trabajo independiente o prototipos provisionales, sin declarar resuelta esa parte.
4. En listas, galerias, timelines o sliders, acordar por bloque: editar valores, anadir, eliminar y reordenar; cantidad fija o variable y limites necesarios. No convertir cuatro hitos en cuatro campos rigidos ni en un repetidor libre sin resolver esas operaciones.
5. Identificar alcance por objeto, compartido o global y propietario real de cada valor. Reutilizar campos nativos y recursos responsables antes de proponer otros. Definir primero significado y uso; concretar almacenamiento, claves e interfaz despues de elegir tecnologia, verificando viabilidad antes de cerrar el stack.

Fijo entre instancias no significa ineditable: un CTA comun puede ser editable globalmente. Una pagina singular no necesita transformarse en una nueva entidad para permitir editar su contenido.

## Desglose Y Tipado

Los ejemplos de componentes y tipos son orientativos, no una lista cerrada ni schemas predefinidos. Analizar cada pieza y, dentro de cada item compuesto, identificar valores independientes segun significado, composicion, mantenimiento y consumo. No llamar "texto de timeline" a un bloque que necesita etiqueta, titulo, cuerpo, icono, imagen y pie por separado; tampoco crear todos esos campos si el diseno solo necesita etiqueta y texto.

Para cada valor/subcampo justificar tipo logico, control editorial y representacion admitida por el stack; no confundirlos ni inferir el tipo solo por su apariencia:
- Prosa que el cliente necesita formatear: priorizar WYSIWYG/rich text acotado (o editor nativo adecuado) frente a HTML manual; definir formatos permitidos sin exponer layout. Conservar cuerpo/extracto nativos cuando encajen, no duplicarlos.
- Titulo, etiqueta, direccion simple u otra cadena sin formato: text; texto multilinea sin formato: textarea. La longitud por si sola no exige WYSIWYG ni toda cadena debe admitir HTML.
- Cantidad con significado numerico: number o equivalente con precision/unidad/validacion adecuadas. Una etiqueta "01" o identificador puede ser text para conservar formato; importes y datos calculados mantienen su responsable, no se vuelven cadenas editoriales por comodidad.
- Fecha/hora, booleano, opciones cerradas, URL/enlace, email, telefono, referencia/relacion u otros datos: control y validacion apropiados a su semantica y uso real; no fabricar entidades ni formatos innecesarios.
- Imagen/archivo, galeria o icono significativo: control de medio/seleccion soportado, con metadatos pertinentes. No convertir un icono decorativo en dato por rutina ni permitir HTML/SVG arbitrario para elegirlo.
- Conjunto compuesto: grupo de subcampos, repetidor, relacion u otra estructura segun cardinalidad, operaciones y vida propia. Cada subcampo conserva su tipo y validacion; no serializar todo en un unico textarea o WYSIWYG para evitar modelarlo.

Comprobar tipos, subcampos, anidacion, formatos y controles realmente disponibles en la version/modulos del gestor JetEngine, ACF, otro CMS o interfaz custom elegidos. Los nombres anteriores expresan capacidades, no claves universales de API. Si un tipo no esta soportado, proponer representacion equivalente que conserve semantica/edicion, declarar pendiente o justificar una ampliacion; no inventar compatibilidad ni sustituir el gestor en silencio. En interfaz propia aplicar el mismo criterio a formulario, schema, validacion, persistencia y renderer. Registrar la definicion una sola vez en arquitectura y referenciarla desde el contrato.

## Fuente Canonica Del Proyecto

Registrar una seccion `Editabilidad del contenido` en `03-arquitectura/arquitectura-datos.md` o en la fuente arquitectonica equivalente ya adoptada. No crear otra matriz obligatoria, JSON ni registro del panel LMB. El contrato describe el modelo; los valores del producto viven en su recurso responsable.

Usar filas resumidas y detalle solo para estructuras complejas:

| ID / superficie / contenido | Decision / actor / operaciones | Propietario / alcance / campo | Interfaz / consumidor | Reglas / prueba / estado |
|---|---|---|---|---|
| Identificador estable y seccion/campos incluidos | Propuesto, acordado o pendiente; editable, fijo o mixto para ese actor; operaciones de lista | Recurso nativo o personalizado, clave/ruta, valor por objeto o compartido/global | Donde se edita y quien lo renderiza; pendiente si falta tecnologia | Tipo/subcampos, cardinalidad, limites, permisos, vacios y evidencia |

Precisar cuando importe: obligatoriedad, formatos de rich text permitidos, seleccion/carga de medios y texto alternativo, validacion, estado vacio/fallback, acceso por registro/campo y borrador/publicacion. No inventar limites numericos ni flujos de aprobacion. Registrar procedencia del acuerdo y distinguir `definido`, `implementado` y `verificado`; una aprobacion no prueba implementacion.

Wireframes y mapeos de frontend referencian IDs y origen, sin copiar el schema ni mantener otra autoridad de permisos. El copy conserva su fuente editorial; no se convierte en una segunda base editable de los valores desplegados. El contrato visual sigue siendo la autoridad de diseno.

## Traduccion Al Stack

Con WordPress existente o elegido, leer `sistema-lmb/especializaciones/wordpress/datos-vistas.md`, especialmente WP-E1: nativos, WooCommerce, option pages, posts/paginas/CPT, terminos, usuarios y otros recursos. La ubicacion del template no decide el propietario del dato. Registrar tambien gestor de campos y canal de implementacion: con JetEngine, campos de JetEngine; con ACF, campos de ACF. No disponer de MCP no autoriza sustituir el gestor por campos custom paralelos; aplicar el discovery y alternativas de WP-E1.

Sin WordPress, reutilizar modelo, CMS o panel existentes. Definir recurso/persistencia, interfaz editorial, operaciones/API, permisos y consumidor en el stack real, sin imponer SQL, CMS externo o panel custom. Si falta una interfaz adecuada para ese actor, explicitar su alcance/coste y dependencia antes de prometer edicion autonoma: una tabla, schema o archivo tecnico por si solos no la demuestran. No construir un panel por rutina.

Mantener el diseno en templates/componentes. Exponer contenido tipado y rich text acotado cuando encaje, no HTML/CSS/JS arbitrario ni un builder para mantener el layout. Comprobar restricciones del editor real: esconder controles no garantiza permisos. No otorgar administracion para resolver una pantalla ni retirar privilegios ajenos al alcance; controlar escritura en servidor o capa responsable y comprobar otras vias de acceso.

## Existentes Y Cambios Tardios

Ante "convierte esta seccion en editable", usar contenido y maqueta/render reales para definir el desglose; si el encargo pide aplicar, el responsable continua con la especializacion de implementacion del stack, su interfaz y pruebas dentro del entorno autorizado. No detener un encargo de conversion en una matriz documental ni pedir otra aprobacion por cada campo ya cubierto. Esta skill define el modelo, no sustituye esa implementacion ni los permisos de produccion/datos vivos.

Inspeccionar solo las partes autorizadas y proponer origen -> destino, operaciones y semilla inicial, preservando contenido, clases, estructura, interacciones, IDs y URLs salvo cambio solicitado. No rehacer la arquitectura completa ni elegir otro stack por comodidad.

Definir no migra. La aplicacion posterior separa schema/interfaz, inicializacion y cambio de lecturas; no sobrescribe valores ya editados ni mantiene HTML antiguo y campos como dos autoridades. Datos vivos necesitan autorizacion y rollback proporcional. Un cambio estructural usa `cambio-alcance`; un campo acotado no reinicia fases.

## Ejemplos De Decision

- Quienes somos: introduccion corta como campo local si es distinta del cuerpo; texto largo en el cuerpo nativo cuando encaje; galeria de medios; timeline con subcampos y operaciones acordadas. La Page y su template se conservan; flechas, estilos y animacion no son campos editoriales.
- Precios: permitir editar importes/descripciones de ciertos bloques, dejando otros textos fijos si asi se acuerda. Si pertenecen a productos WooCommerce, consumir esos productos, no copiar sus precios a campos editoriales.
- Dato global en muchas paginas: option page en WP cuando corresponda. Dato de un registro CPT, termino de taxonomia o perfil de usuario mostrado en muchos sitios: conservar ese propietario, no trasladarlo a options por repetirse su render.

## Verificacion Y Retorno

Comprobar que cada parte acordada tiene propietario, interfaz, consumidor y limites resueltos o pendientes explicitos. El contenido/HTML puede revelar campos necesarios para proponer y registrar; no darlos por existentes ni conectarlos a claves inventadas. No crear entidades por seccion ni duplicar titulo/cuerpo/precio nativos. Una maqueta HTML puede representar valores estaticos trazados: no demuestra edicion funcional ni debe llevar PHP/logica de negocio.

Exigir a la implementacion autorizada evidencia proporcional:
- El actor permitido cambia, guarda, recarga y ve el resultado en el frontend; el cambio global llega a sus consumidores y uno local no altera otros registros.
- El actor no autorizado no puede escribir mediante otras pantallas, API o endpoints; no basta ocultar el builder.
- Operaciones y limites de lista, contenido largo, cero, vacios y medios ausentes se comportan segun lo acordado; no reaparece silenciosamente el contenido hardcodeado antiguo al vaciar un campo. Distinguir semilla inicial de fallback aprobado y aplicar validacion/escape por contexto.
- El diseno y responsive toleran las variaciones admitidas. Capturas prueban render, no persistencia, permisos ni aprobacion humana.

Devolver fuente/IDs, acuerdo, mapeo, faltantes, dependencias y evidencia con su limite real. Sin acceso al producto, entregar definicion y pruebas pendientes, no afirmar conversion o edicion funcional. Esta skill no instala, conecta, publica, migra ni concede autorizacion sobre datos vivos.
