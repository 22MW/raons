---
name: preparar-entorno-proyecto
description: Diagnosticar en solo lectura y, bajo autorización expresa, preparar el entorno objetivo de un proyecto (aplicación, CLI, servicio o web), con auditoría previa, plan comprensible, instalación controlada, verificación y documentación reproducible, derivando a WordPress o n8n cuando ese componente esté elegido.
---

# Preparar Entorno De Proyecto

## Responsabilidad

Skill del Desarrollador para caracterizar y, cuando se autoriza, preparar el entorno real del proyecto sin imponer PHP, Docker, un servidor, un SDK o un sistema operativo concreto. `preparar-entorno-wordpress`, `preparar-entorno-n8n` y `configurar-entorno-desarrollo` siguen siendo especializaciones; esta skill es la capacidad general que las precede o las cubre cuando ninguna aplica.

Diagnóstico y preparación son operaciones distintas. La exploración de una idea no autoriza instalar: solo puede proponer una comprobación acotada. Instalar, conectar o modificar el equipo requiere autorización para ese entorno y alcance.

## 1. Diagnóstico (Solo Lectura)

Antes de proponer cambios, comprobar lo que realmente existe y distinguir lo verificado de lo desconocido:

- sistema operativo y arquitectura, cuando sea relevante;
- herramientas ya instaladas y sus versiones;
- gestores de paquetes disponibles;
- runtimes, SDK, compiladores y utilidades de construcción necesarios;
- configuraciones relevantes y posibles conflictos de versión;
- dependencias ya disponibles dentro del proyecto y sus archivos de bloqueo;
- conexiones, permisos o credenciales que pudieran hacer falta, sin exponer secretos;
- requisitos del dispositivo, cuenta externa o servicio que no puedan comprobarse localmente.

No reinstalar una herramienta solo porque no se ha comprobado su existencia. No confundir «no lo encuentro» con «no está instalado» ni «está instalado» con «funciona para este proyecto». El diagnóstico no modifica archivos, no instala dependencias ni prepara el entorno; puede guardar un informe local si forma parte del encargo.

## 2. Plan De Preparación

Antes de mutar nada, presentar de forma comprensible, aplicando la comunicación adaptativa:

- nombre de la herramienta o dependencia;
- qué es y para qué sirve;
- por qué resulta necesaria para este proyecto;
- si es gratuita, de pago o tiene límites;
- si requiere registro, cuenta o consentimiento externo;
- si se instala en el ordenador, dentro del proyecto o como servicio remoto;
- versión recomendada y compatibilidades conocidas;
- fuente oficial o repositorio fiable;
- qué puede instalar o modificar adicionalmente;
- cómo comprobaremos que funciona;
- qué alternativa existe si no podemos utilizarla.

No presentar una tabla de nombres técnicos sin contexto ni convertir el plan en un manual interminable. La profundidad depende del impacto: una biblioteca local puede explicarse en una frase; instalar un SDK, un runtime o un servicio externo exige más detalle.

## 3. Autorización Y Agrupación

Agrupar las operaciones seguras y previamente explicadas que forman parte del mismo alcance. No convertir cada comando inocuo en una aprobación independiente. Se vuelve a consultar cuando cambia el destino, la versión, el coste, los permisos, el alcance o el efecto sobre el equipo.

Producción, publicación, datos vivos, cuentas externas, servicios de pago, privilegios elevados y cambios globales conservan autorización específica. Una autorización para preparar el entorno no autoriza desplegar, conectar servicios reales ni modificar datos.

## 4. Instalación Controlada

- Preferir fuentes oficiales y herramientas mantenidas.
- Usar versiones compatibles y reproducibles; fijar las que el proyecto necesite.
- Evitar comandos innecesariamente agresivos o que alteren más de lo necesario.
- No instalar globalmente si la dependencia puede vivir dentro del proyecto.
- No ejecutar scripts remotos opacos sin inspeccionar su procedencia y sus riesgos.
- No elevar privilegios ni modificar configuraciones globales sin autorización explícita.
- No borrar ni sobrescribir instalaciones existentes sin evaluar las consecuencias.
- No introducir secretos en documentación, logs, repositorios ni prompts.
- No activar servicios de pago ni contratar recursos sin autorización.
- Si una herramienta deniega una operación, informar del permiso y la operación exactos; no cambiar permisos ni usar otro instalador para eludir el control.

## 5. Verificación

Una instalación no se considera completada porque un comando terminó sin error. Comprobar, en la medida de lo posible:

- que la herramienta está disponible en el contexto correcto;
- que la versión es la esperada;
- que las dependencias son compatibles;
- que el proyecto puede utilizarla;
- que existe una prueba mínima de funcionamiento;
- que el resultado se corresponde con el objetivo.

Si la comprobación requiere un dispositivo real, una cuenta externa, una acción manual o un permiso que no tenemos, indicarlo expresamente. No afirmar que algo funciona cuando todavía no se ha probado. Instalación, configuración, ejecución y resultado verificado son evidencias distintas.

## 6. Documentación Reproducible

Documentar lo necesario para que otra persona pueda preparar el entorno sin depender de la memoria del agente. Reutilizar `06-implementacion/entorno-tecnico.md`, `06-implementacion/setup-proyecto.md` o la fuente que el proyecto ya haya adoptado; no crear un archivo por apartado.

Cuando corresponda, conservar:

- requisitos del entorno y del dispositivo;
- herramientas y versiones utilizadas;
- pasos de instalación y configuración;
- dependencias del proyecto y archivos de bloqueo;
- variables de entorno necesarias, sin valores secretos;
- comandos habituales para iniciar, probar, compilar o ejecutar;
- problemas conocidos y soluciones verificadas;
- requisitos adicionales para publicar o distribuir el resultado.

La documentación debe permitir reproducir el proceso a alguien que no domina todas las herramientas. No guardar credenciales; usar placeholders o «credencial configurada externamente».

## 7. Pruebas Técnicas Aisladas (Spikes)

Una prueba técnica sirve para resolver una incertidumbre concreta, no para empezar el producto por la puerta de atrás. Antes de ejecutarla, explicar:

1. qué incertidumbre queremos resolver;
2. qué prueba mínima sería suficiente;
3. qué herramientas y dependencias requeriría;
4. qué modificaciones haría en el entorno;
5. cómo sabremos si ha funcionado;
6. qué decisión permitirá tomar.

Aislarla del proyecto definitivo cuando corresponda: carpeta temporal, rama, contenedor, máquina o proyecto desechable. No crear estructura permanente, dependencias globales ni arquitectura por accidente. Registrar el resultado, sus límites y la decisión que informa en `00-proyecto/exploracion.md` o en la fuente adoptada. Si no se puede ejecutar, declararlo; no simular el resultado.

## Límites Del Runtime Y Seguridad

El entorno LMB es Kilo extensión de VS Code y Kilo CLI ocasional, según `sistema-lmb/contratos/runtime-kilo.md`. Primero metadata pública local y capacidades realmente comprobadas, sin lanzar CLIs que instalen o activen servicios. Otro host instalado no se convierte en destino, prioridad o requisito. No copiar configuración, modelos, permisos o datos privados, migrar todas las skills por rutina ni fingir interoperabilidad por generar un derivado. No usar `kilo debug config` como comprobación inocua ni abrir otra sesión suponiendo que hereda el modelo o el contexto actual.

Si el encargo necesita inventario de capacidades o integraciones, mantener solo metadata en su fuente vigente o `integraciones/REGISTRO.md` según `sistema-lmb/contratos/operacion-proyecto.md`. Registrar evidencia de entorno y límites; acceso no configurado no es conexión verificada. No copiar credenciales, IDs privados, URLs sensibles o configuración de otro workspace. No instalar ni conectar para completar una fila.

No se instala runtime o dependencias por costumbre, no se conectan servicios, no se sincroniza ni publica, y no se convierte una preferencia de host o contenedor en requisito del proyecto. Una denegación o una dependencia ausente se informa con la operación y el permiso exactos; no se cambian permisos ni se usa otro instalador para eludirla.

## Output

Devolver diagnóstico, plan, autorización aplicada, cambios realizados, verificaciones, límites, rollback proporcional cuando exista y documentación actualizada. No afirmar que el entorno está listo si solo se creó estructura o se instaló sin prueba.
