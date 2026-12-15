---
name: implementar-automatizacion-n8n
description: Conectar n8n por MCP/OAuth e implementar, diagnosticar y probar workflows con IA, OpenCode Go, WordPress u otras APIs, con contratos JSON, recuperacion segura y credenciales externas.
---

# Implementar Automatizacion N8n

Skill portable para conectar clientes MCP y construir o corregir automatizaciones reales. No presupone sector, CMS, proveedor de IA, plugins ni estructura de carpetas. No convierte una oportunidad detectada en autorizacion de implementacion.

## Elegir El Alcance

- **Conexion:** configurar MCP/OAuth y consultar capacidades. No crear, probar ni ejecutar workflows si no se ha pedido.
- **Diagnostico:** inspeccionar configuracion, respuestas y ejecuciones existentes; corregir solo dentro del alcance autorizado.
- **Workflow:** implementar un proceso acordado, con sistemas, entradas, salidas, efectos y revision humana definidos.
- Instalar/actualizar n8n, Docker, proxy, DNS o firewall es otro encargo. No administrar el VPS por suponer que MCP lo necesita.
- Si se solicita un Agent de primera clase de n8n, usar su referencia y herramientas especificas. No sustituirlo silenciosamente por un workflow con AI Agent node.

La especificacion puede estar en los artefactos vigentes del proyecto o en decisiones explicitas de la conversacion. Usar la arquitectura y el stack existentes cuando los haya; no exigir carpetas LMB a otro proyecto ni inventar una arquitectura para una conexion acotada.

## Referencias Por Necesidad

- [Conexion MCP, OAuth y credenciales](references/conexion-mcp-y-credenciales.md): conexion Kilo/n8n, pasos manuales, tres autenticaciones independientes y diagnostico de acceso.
- [IA y contratos de salida](references/ia-y-contratos-json.md): OpenCode Go, vision, JSON Schema, validacion, presupuestos y errores del modelo.
- [WordPress, formularios y recuperacion](references/wordpress-formularios-y-recuperacion.md): campos reales, binarios, persistencia del formulario, duplicados, recuperacion y QA.

Leer solo las referencias aplicables. Las tres viven en esta carpeta: la skill se puede trasladar completa a `.kilo/skills/implementar-automatizacion-n8n/` de otro proyecto. No instala configuracion global ni necesita archivos de este repositorio.

## Reglas No Negociables

1. Separar acceso tecnico, permiso de herramienta y autorizacion del usuario. Ni OAuth ni una regla `allow` autorizan publicar, borrar o tocar datos vivos fuera del encargo.
2. No pedir secretos en el chat ni guardarlos en codigo, Markdown, prompts, exports o logs. Usuario y credenciales se configuran en las interfaces seguras correspondientes; conservar solo referencias no secretas.
3. Empezar por la instancia existente: contexto, preferencias guardadas y workflows equivalentes. Reutilizar antes que duplicar.
4. Descubrir tools, schemas, versiones, recursos y capacidades reales antes de configurarlos. No extrapolar desde otra instancia ni fijar un numero de herramientas.
5. Conservar la fuente de verdad del negocio. No introducir una Sheet, tabla o base paralela por comodidad.
6. No tratar HTTP 200, JSON parseable ni un acuse de escritura como prueba del resultado final. Validar contenido y releer los valores persistidos.
7. Nunca completar un fallo de IA con hechos inventados, booleanos favorables, permisos, fechas o medidas supuestas. Distinguir dato manual, inferencia autorizada y desconocido.
8. Preferir pruebas sin efectos; una prueba real puede consumir cuota, enviar imagenes y crear contenido. Explicar y respetar el alcance antes de ejecutarla.
9. Crear inicialmente sin publicar. Activacion, canales externos, borrados y publicacion final requieren la autorizacion aplicable.
10. Si se deniega una operacion, informar el permiso exacto. No usar CLI, JSON-RPC directo, otro agente o credenciales adicionales para eludirlo.

## Decisiones Explicitas

- Listar y buscar workflows existentes antes de crear; inspeccionar los workflows candidatos y reutilizar, modificar, crear o bloquear por solapamiento. No duplicar.
- Si el MCP no esta disponible, cerrar como `no_implementado`; no fingir discovery, creacion ni QA.
- Usar reglas deterministas antes que LLM; la IA solo cuando aporte valor y exista un contrato verificable.
- Toda automatizacion con efectos sensibles exige aprobacion humana, pruebas y rollback proporcional.

## Preflight

1. Precisar instancia, entorno, objetivo, destino, datos enviados, costes y efectos permitidos. Preguntar de una en una las decisiones que realmente bloqueen.
2. Revisar la configuracion que Kilo carga de verdad; una plantilla no demuestra conexion. Priorizar el MCP oficial con OAuth cuando este soportado.
3. Comprobar autenticacion, carga de herramientas en el cliente efectivo y discovery de solo lectura. Diagnosticar CLI y extension como clientes que pueden necesitar reconexion; no asumir que uno verifica al otro.
4. Antes de mutar n8n, leer preferencias; buscar workflows por proceso, disparador, sistemas y destino; inspeccionar candidatos y referencias de credenciales sin secretos.
5. Clasificar: `reutilizar`, `modificar`, `crear`, `sin_cambios` o `bloqueado_por_solapamiento`.
6. Confirmar el schema del destino: tipo de recurso, campos, tipos, valores/terminos existentes, permisos y canal real de escritura. Ver los campos en una UI no garantiza su exposicion por la API elegida.
7. Acordar revision humana, deduplicacion, estado parcial, retencion, pruebas y rollback proporcional. Si falta autorizacion para ese entorno o efecto, obtenerla antes de hacerlo.

Sin canal operativo, cerrar el diagnostico como `no_implementado` o `pendiente`; no afirmar que se inspecciono o creo un recurso remoto.

## Construir Por Capas

1. **Destino:** comprobar autenticacion con una lectura inocua y la capacidad necesaria; no estrenar una integracion con publicacion o borrado.
2. **Modelo:** verificar catalogo, modalidad y protocolo; probar un contrato sintetico con todos los campos exigidos, no solo `{"ok":true}`.
3. **Entrada:** validar archivo/datos, normalizar vacios y listas, limitar volumen y separar datos manuales de instrucciones.
4. **Contrato:** JSON Schema estricto si lo soporta la combinacion proveedor/modelo, ejemplo completo y validacion determinista posterior.
5. **Persistencia:** guardar solo campos permitidos, preservar estados seguros, vincular medios y verificar por readback.
6. **Recuperacion:** reservar o identificar el intento; reutilizar solo recursos parciales propios y comprobados, sin recrearlos a ciegas.
7. **Interfaz:** probar el formulario real y su pantalla final, no solo los nodos. Los formularios asincronos pueden requerir ejecuciones guardadas para consultar su estado.

En n8n, usar las referencias SDK y best practices disponibles antes de escribir workflow code; buscar nodos, leer sus tipos y validar cada configuracion. Validar el grafo completo antes de crearlo. Al editar, actualizar parametros en lugar de eliminar/recrear nodos con subnodos o conexiones. Vincular IDs de credenciales existentes y organizar etapas en grupos validos; revisar advertencias y releer el recurso guardado.

No instalar nodos comunitarios sin aprobacion. Si se solicitan alertas de fallo, explicar y acordar Error Trigger en el propio workflow o manejador separado antes de configurarlos; no activar un manejador como efecto colateral.

## Contrato De Aceptacion

- La conexion se verifica sin inventar capacidades y sin ejecutar operaciones de negocio durante un discovery.
- Las referencias de credenciales corresponden al servicio, usuario y entorno correctos; ninguna prueba obliga a exponer secretos.
- La IA devuelve todos los campos exigidos, valores validos y una respuesta no truncada; salidas incompletas dejan un estado seguro y un error concreto.
- Los datos manuales tienen prioridad determinista. Las inferencias solo cubren lo autorizado, se marcan como tales y pueden quedar pendientes por falta de evidencia.
- Reenvios, fallos despues de crear un recurso y reanudaciones no duplican silenciosamente contenido ni pisan recursos completados.
- Se comprueban por separado logica simulada, APIs reales, persistencia del destino, navegador y revision humana. No extender la evidencia de una capa a las otras.
- Retirar las ramas temporales, restaurar nodos interactivos, releer la configuracion y mantener lo necesario para que el resultado siga funcionando.

## Cierre

Entregar enlaces/IDs no secretos, decision reutilizar/modificar/crear, cambios, pruebas ejecutadas y sus efectos reales, limitaciones, retencion, activacion y recuperacion. Actualizar el registro operativo existente del proyecto en un checkpoint; no imponer nombres de carpeta ni crear documentos vacios para cumplir esta skill. No incluir fotos, payloads sensibles, razonamiento interno ni secretos en ese registro.

Indicar el proyecto/carpeta reales donde n8n guardo el workflow. Distinguir preparado, validado, probado con servicios simulados, probado con datos reales, revisado por el usuario y publicado. Una aprobacion del piloto no autoriza por si sola produccion.
