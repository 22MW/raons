# Operativa MCP N8n

Referencia para inspeccionar e implementar workflows n8n mediante un MCP remoto cuando n8n forma parte del stack validado. El servidor real y su discovery prevalecen sobre ejemplos: tools, schemas y permisos pueden variar.

## Disponibilidad

1. Revisar la configuracion realmente cargada por Kilo; `kilo.example.jsonc` solo es plantilla.
2. Confirmar servidor activo, endpoint correcto y respuesta valida.
3. Ejecutar discovery y distinguir operaciones de lectura, escritura, activacion y eliminacion.
4. Verificar el entorno/instancia y el alcance del usuario tecnico.

La ausencia del MCP no impide diseñar `03-arquitectura/automatizaciones.md`, pero bloquea cualquier afirmacion de inspeccion o implementacion remota por ese canal.

## Secuencia Antes De Mutar

1. Buscar workflows por nombre, trigger, aplicaciones y resultado.
2. Leer candidatos completos y detectar equivalencia, solapamiento, dependencias y activacion.
3. Inspeccionar tipos de nodos y referencias de credenciales disponibles sin revelar valores.
4. Elegir `reutilizar`, `modificar`, `crear`, `sin_cambios` o `bloqueado_por_solapamiento`.
5. Presentar el cambio, efectos, pruebas y rollback.
6. Obtener autorizacion explicita para modificar esa instancia si el alcance aun no la cubre.

No crear primero y comprobar duplicados despues.

## Seguridad

- El header usa `Authorization: Bearer [TOKEN_N8N_CONFIGURADO_EXTERNAMENTE]` solo como placeholder.
- Tokens, API keys, passwords, application passwords y client secrets no se guardan en Markdown, prompts, logs, exports versionables ni archivos del proyecto.
- Las credenciales se crean y almacenan en n8n o en un mecanismo privado externo; la documentacion conserva solo nombre/ID no secreto y finalidad.
- Si aparece un secreto versionado o en una fuente que vaya a persistirse, detener la operacion, advertir, retirar el secreto del artefacto y recomendar revocacion/rotacion. No copiarlo para diagnosticar.
- Aplicar minimo privilegio, instancia correcta y desactivacion/revocacion cuando el acceso deje de ser necesario.

## Cambios Y QA

Preferir editar un workflow existente compatible. Crear desactivado cuando sea posible y activar solo tras pruebas y autorizacion aplicables. Releer el recurso tras cada cambio.

Las pruebas cubren segun riesgo: happy path, datos incompletos, duplicados, API/timeout/credencial/servicio caido, reejecucion, idempotencia, errores parciales, aprobacion humana y rollback. Una respuesta 2xx o tool exitosa no prueba por si sola el efecto final en WordPress, CRM, email, facturacion o redes.
