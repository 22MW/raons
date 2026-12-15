---
name: mantenimiento-wordpress
description: Diagnosticar o ejecutar mantenimiento de sitios WordPress con la interfaz oficial disponible, bajo autorización y con verificación.
---

# Mantenimiento WordPress

Capacidad transversal y opcional del ciclo de vida, no fase. Puede activarse después de un proyecto, durante una web existente o como tarea puntual. No modifica por sí sola el alcance del proyecto ni obliga a contratar mantenimiento.

## Naturaleza

Dos modos internos:

- `diagnostico`: solo lectura. Caracteriza el estado de mantenimiento del sitio (actualizaciones, backups, uptime, salud, seguridad observable, rendimiento básico) e identifica el mantenimiento pendiente. Puede preparar la información para un reporte de pre-mantenimiento y una propuesta al cliente.
- `operacion`: mutante y autorizado. Ejecuta las acciones de mantenimiento aprobadas con la interfaz oficial adecuada, verifica el resultado y documenta.

El proveedor no está fijado: si Modular DS está disponible y es adecuado se prefiere; si no, se usa la alternativa del stack (ManageWP u otra) o el canal WordPress habitual. La ausencia de un MCP concreto no bloquea el modo que pueda resolverse por otra vía.

## Inputs

- Sitios objetivo exactos (dominio o identificador inequívoco). Nunca «todas las webs» por defecto.
- Modo, alcance y autorización: lectura para `diagnostico`; acciones concretas, entorno, backup/rollback y autorización vigente para `operacion`.
- Configuración de canales realmente cargada y estado de autorización de cada interfaz.
- Stack y mantenimiento previsto, si existen.
- Referencias: `sistema-lmb/documentos/operativa/mcp-modular-ds.md`, `sistema-lmb/documentos/integraciones-referencia.md` y `sistema-lmb/documentos/operativa/entorno-wordpress.md` cuando haya operación sobre entorno o datos vivos.

## Proceso — modo `diagnostico`

1. Identificar sitios objetivo y accesos de lectura.
2. Detectar canales disponibles (MCP configurado y autorizado, REST/admin de lectura, otro). Un MCP definido en una plantilla no prueba conexión.
3. Discovery real de capacidades; registrar método y confianza (`confirmado`, `inferido`, `no_verificado`).
4. Recopilar estado: versiones y actualizaciones pendientes, estado de backups, uptime/incidencias, salud del sitio, señales de seguridad y rendimiento.
5. Identificar mantenimiento pendiente y riesgos, separando fallo de mejora y priorizando por impacto.
6. Producir el informe de diagnóstico y, si procede, el material de pre-mantenimiento para el cliente.

Límites del modo: no actualiza, no restaura, no instala, no modifica configuración ni datos. Sin acceso suficiente, marcar `no_verificado` y no simular el estado real.

## Proceso — modo `operacion`

1. Confirmar que cada acción está dentro del alcance autorizado, con sitio, entorno y efecto declarados.
2. Para acciones no triviales o sensibles, presentar alcance e impacto y obtener confirmación cuando no estén ya cubiertas por una autorización vigente.
3. Elegir la interfaz oficial de mayor nivel disponible para esa capacidad: MCP → API oficial → panel/manual → custom verificado.
4. Ejecutar una acción o lote definido, nunca por inferencia ni sobre sitios no declarados.
5. Releer el recurso afectado y verificar el resultado real; una respuesta 2xx o una tool exitosa no prueban por sí solas el efecto final.
6. Documentar acción, sitios, antes/después, verificación, rollback y pendientes.

Acciones especialmente sensibles — eliminación, restauración de backup, actualizaciones en producción y cambios masivos: exigen autorización específica con alcance e impacto explícitos y rollback proporcional. Nunca se ejecutan porque el canal tenga capacidad multi-sitio.

## Reportes

Los reportes de mantenimiento y pre-mantenimiento pueden ser una capacidad del proveedor (por ejemplo Modular DS) cuya interfaz programática no está confirmada. Se obtienen por la vía realmente disponible y se documentan como pendientes si no lo están. No se inventan tools ni endpoints.

## Output

- `diagnostico`: informe en `06-implementacion/mantenimiento/diagnostico-mantenimiento.md` cuando exista proyecto y el encargo lo pida; en una consulta puntual puede bastar la respuesta.
- `operacion`: registro en `06-implementacion/mantenimiento/registro-mantenimiento.md` con acciones, verificación y rollback.
- Actualizar estado solo al cerrar un checkpoint real.

## Seguridad

- Lectura sin efectos laterales; escritura y destructivas con autorización y rollback.
- Nunca ejecutar operaciones masivas, restauraciones o eliminaciones por inferencia.
- Secretos fuera del repositorio; la documentación usa placeholders.
- Producción y datos vivos conservan las reglas de `SISTEMA.md` y `operativa/entorno-wordpress.md`.

## Completitud

El modo termina con el informe o el registro entregado, la verificación explícita y cualquier limitación real declarada. Ninguna acción no autorizada se ejecuta por el hecho de disponer del canal.
