# Operaciones locales del proyecto

El alumno recibe una plantilla ZIP desde su canal autorizado (web o Discord), la extrae en una carpeta nueva, la renombra y abre ESA carpeta en VS Code/Kilo. Metodo, agentes, documentos y `web/` cuando aplique conviven ahi. No necesita un instalador propio, cuenta GitHub o conexiones del autor. Node LTS sigue siendo necesario para utilidades/panel. Abrir un asistente requiere su acceso al modelo, independiente de la descarga del workshop.

## Inicio

Cuando pide empezar un proyecto en una plantilla descargada, el Jefe puede preparar su base con `node tools/proyecto-local.mjs iniciar`, desde esa carpeta. Esta utilidad comprueba los archivos del manifiesto antes de registrar sus huellas: no reemplaza documentos, no crea briefing o perfiles, no aprueba alcance ni exige entrevista por rutina. Si ya esta registrada, conserva su base. Si falta el manifiesto o hay metodo editado, informa sin adoptar archivos desconocidos. No la invoques para un simple microcambio ni sobre el maestro de desarrollo.

Despues aplicar `recorrido-proyecto.md` e `iniciar-proyecto`: conocer intencion/situacion, entrevista de Estratega cuando corresponda y acuerdo de primera version. El usuario no debe escribir comandos en una consola para acceder al metodo.

## Panel

El panel es opcional y el metodo funciona en Kilo sin el. El autor elige `Incluir panel local` al exportar; por defecto la casilla esta desmarcada. Sin panel se conservan agentes, skills, contratos, documentos y herramientas compartidas de datos, pero no servidor/interfaz, BAT, comando o tarea de apertura. No exigir panel, formulario o Node solo para conversar y trabajar sobre los archivos en Kilo; las utilidades Node conservan su propio requisito. Comprobar que la entrega incluye el acceso/servidor antes de ofrecer abrirlo. Si no lo incluye, informar y continuar en Kilo, sin instalar ni reconstruir el panel automaticamente.

En una entrega con panel, la carpeta extraida ya puede ser el proyecto, aunque aun no tenga documentos: en Windows, doble clic en `abrir-panel.bat` abre el panel de ESA carpeta con Node, sin crear otro proyecto, registrar una base, usar IA ni abrir antes VS Code/Kilo. El acceso permanece dentro de la carpeta; no moverlo por separado. Conservar abierta su ventana mientras se usa el panel; Ctrl+C o cerrar esa ventana detiene ese proceso. Si faltan documentos, mostrar su ausencia sin generar datos. No requiere instalador o EXE propio; Kilo y la tarea de VS Code son alternativas, no requisitos para abrir el panel. Node sigue siendo necesario y no se instala automaticamente.

Ante "abre el panel", iniciar `node tools/proyecto-local.mjs panel --open` con directorio de trabajo de este proyecto. Usar la herramienta de procesos persistentes disponible, sin `&`, nohup, nuevas sesiones IA o cambios de permisos. Mostrar la URL que devuelve el servidor, no una direccion supuesta: puede coexistir otro proyecto en otro puerto. Detener el proceso de esa tarea para cerrar el panel; no matar todos los procesos Node.

Alternativa sin escribir comandos: VS Code > Terminal > Ejecutar tarea > LMB: abrir panel de este proyecto. Puede mostrarse una terminal de salida, pero el usuario no tiene que teclear. Las tareas no se autoejecutan al abrir el ZIP. Si Node no existe, dar enlace oficial para instalarlo con consentimiento; no instalarlo automaticamente.

## Actualizacion

Descargar la version nueva desde el enlace autorizado de la web/canal, extraerla aparte y aportar su ruta exacta. El agente no lee cookies del navegador, pide tokens, escanea el disco o supone permiso para descargar desde servicios privados.

1. Cerrar panel/agentes que escriban en el proyecto.
2. Planificar `node tools/proyecto-local.mjs actualizar --desde RUTA_ABSOLUTA_DEL_PAQUETE_EXTRAIDO` con rutas correctamente entrecomilladas y cwd del proyecto. Solo el agente utiliza esta utilidad; no copiar su sintaxis al alumno como recorrido principal.
3. Revisar resultados con el usuario: se conservan ediciones locales; conflictos bloquean el lote. No pedir otra confirmacion si la autorizacion de aplicar ya es inequivoca y cubre ese destino.
4. Aplicar la misma operacion con `--aplicar`, y verificar version/marca y resultado. No forzar conflictos ni editar manifiestos para pasar.
5. Ante interrupcion, recuperacion explicita con `node tools/proyecto-local.mjs recuperar`: restaura solo datos/marca conocidos; no pisa modificaciones posteriores.

La base instalada es la referencia vigente tras iniciar/actualizar. `MANIFIESTO-PAQUETE.json` conserva el origen de la plantilla descargada, no sustituye la marca instalada despues de una actualizacion. No duplicar el metodo en un registro editable ni inferir su version del titulo de carpeta. Una version empaquetada declara su propia version; no se acepta sobreescribirla con otra etiqueta.

Las herramientas no modifican `web/`, documentos o perfiles durante actualizaciones del metodo. Los archivos retirados de versiones anteriores solo se retiran con evidencia de propiedad y huella coincidente; cambios del usuario causan conflicto/revision. No migrar automaticamente proyectos antiguos sin base verificable. Se mantienen limites de FS local, procesos cooperantes, sin CAS final del SO ni garantia ante cortes electricos.

## Autor y privacidad

La plantilla publica con panel incluye `abrir-panel.bat` como acceso opcional Windows, no instalador ni creador de otro proyecto; sin panel no se distribuye ese acceso. Ambas variantes excluyen exportador, fuentes/build internos, EXE obligatorio, configuracion de Kilo/SFTP, conexiones web/n8n/Discord/Novamira del autor o credenciales. El exportador privado permanece en el maestro del autor. Descargar archivos no demuestra por si solo compra o rol: la distribucion vigente sigue en WooCommerce/Bunny y el canal del workshop; no se instala autenticacion o DRM dentro del proyecto.

Los archivos comunes y utilidades Node reducen acoplamiento a Windows; esto no certifica macOS. Carga real de agentes depende de Kilo, permisos y confianza del entorno. No invocar un modelo de pago solo para demostrar instalacion durante pruebas automatizadas.
