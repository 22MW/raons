---
description: Referencia condicional para operar Modular DS como canal de mantenimiento WordPress, por MCP con OAuth y con la API pendiente de verificar.
---

# Operativa Modular DS

## Naturaleza

Modular DS es la recomendación principal del Sistema LMB para mantenimiento y operación de sitios WordPress, no un requisito. Una alternativa del profesional (ManageWP u otra) se acepta si cubre la necesidad. Su territorio: mantenimiento, gestión recurrente y multi-sitio, actualizaciones, backups, uptime, salud, seguridad, rendimiento, reportes y diagnóstico de mantenimiento. No sustituye a Novamira (control técnico), JetEngine (estructura dinámica) ni n8n (automatización).

Interfaces disponibles, por orden de uso:

1. MCP oficial.
2. API oficial, cuando exista y esté verificada (a fecha de este documento está pendiente de verificar; ver «Capacidades»).
3. Panel/manual para lo que ninguna interfaz programática cubra.

## Conexión MCP en Kilo

| Aspecto | Detalle |
|---|---|
| `type` | `remote` |
| URL | `https://mcp.modulards.com/mcp` |
| Autenticación | OAuth 2.1 con la cuenta Modular DS; sin API key ni token en el archivo |
| Requisito | Cuenta Modular DS con sitios conectados; servidor accesible desde internet |

```jsonc
"modulards": {
  "type": "remote",
  "url": "https://mcp.modulards.com/mcp",
  "enabled": false
}
```

- Kilo detecta el flujo OAuth automáticamente al conectar (PKCE y registro dinámico del cliente). No se añaden `headers` ni credenciales al archivo.
- La autorización se completa en el navegador; el token queda en el almacén del cliente, fuera del repositorio. `kilo mcp auth` o el aviso `needs_auth` inician el flujo; `"oauth": false` desactiva la detección automática.
- Los ejemplos de otros clientes (Cursor, VS Code Copilot, Claude Code, Codex) no son intercambiables con la sintaxis de Kilo; consultar `sistema-lmb/documentos/mcp-configuracion-kilo.md`.
- VPN, cortafuegos o bloqueo de ventanas emergentes pueden impedir el flujo.
- La documentación nunca contiene tokens, cookies ni secretos de sesión.

### Activación (por el profesional)

La plantilla del CORE entrega la entrada desactivada: **sin este paso ningún cliente abre el navegador ni solicita credenciales**.

1. Copiar la entrada a la configuración real del proyecto o del equipo (una copia de `kilo.example.jsonc` como `kilo.json`/`kilo.jsonc`, o el archivo global privado).
2. Cambiar `"enabled": false` a `true`.
3. Iniciar la autorización: `kilo mcp auth modulards` (CLI) o el aviso `needs_auth` → Authenticate (extensión).
4. Completar en el navegador: iniciar sesión en la cuenta de Modular DS y autorizar (scope `mcp:use`).
5. Verificar con `kilo mcp auth list` y descubrir capacidades antes de operar.

Requiere cuenta de Modular DS con sitios conectados y acceso a internet sin VPN/cortafuegos que bloquee el flujo. La contraseña se escribe solo en la página de Modular DS; nunca en Kilo ni en el proyecto.

## Discovery obligatorio

El MCP es reciente y evoluciona. No se mantiene un catálogo estático de tools:

1. Detectar la configuración realmente cargada y el estado de autorización.
2. Descubrir tools/resources disponibles y leer sus schemas.
3. Distinguir operaciones de lectura, escritura y destructivas.
4. Usar solo capacidades confirmadas. Si una capacidad del producto no está en MCP, comprobar si existe en la API oficial; si tampoco, procedimiento manual.
5. Consultar las skills internas del proveedor (`skills-index`/`skills-show`) para el dominio de la operación cuando existan; documentan procedimientos recomendados.

No inferir que el MCP puede hacer algo porque la interfaz web lo permita. No inventar nombres de tools.

## Selección de canal por operación

Capacidad necesaria → interfaz de mayor nivel disponible: MCP → API oficial → panel/manual → integración custom verificada. No se usan capacidades disponibles solo porque existan.

## Alcance y seguridad

- Lectura/diagnóstico: puede ejecutarse cuando el encargo lo requiere para caracterizar el estado de mantenimiento.
- Escritura/mantenimiento (actualizar, instalar, activar, desactivar, modificar configuraciones): exige las validaciones habituales del Sistema LMB — sitio objetivo, alcance, entorno, autorización y rollback proporcional.
- Acciones especialmente sensibles: eliminación, restauración de backups, acciones masivas sobre varios sitios y cualquier cambio con efecto en producción. Nunca se ejecutan por inferencia: requieren sitio objetivo, operación, alcance e impacto explícitos y autorización específica.
- Modular DS gestiona múltiples webs: la capacidad multi-sitio no autoriza actuar sobre todas. Cada operación declara sus sitios exactos.
- Producción y datos vivos conservan las reglas generales de `SISTEMA.md` y `operativa/entorno-wordpress.md`.
- El conector instalado en cada sitio se mantiene actualizado. Regla estable: usar una versión soportada y sin vulnerabilidades críticas conocidas.

### Nota fechada (2026-09-28) — incidente de seguridad del conector

CVE-2026-23550 y CVE-2026-23800 afectaron al plugin Modular Connector en versiones ≤ 2.5.1 (bypass de autenticación y escalada de privilegios en su routing interno). Corregido en 2.5.2 y 2.6.0; 2.6.0 introduce autenticación JWT entre plataforma y plugin. A fecha de esta implementación, cualquier versión anterior a 2.6.0 se considera insegura. Es una fotografía temporal: mantener siempre la versión soportada más reciente.

## Reportes y pre-mantenimiento

- Los reportes de mantenimiento y pre-mantenimiento son capacidades del producto. Su exposición por MCP no está confirmada a fecha de este documento (el equipo de Modular DS indica que llegará, «todavía» no); la API pública tampoco está verificada.
- Mientras no se confirmen por discovery, la obtención de reportes se realiza desde el panel y se documenta como capacidad pendiente, sin inventar tools ni endpoints.
- El modo `diagnostico` de la skill `mantenimiento-wordpress` usa las capacidades realmente disponibles para caracterizar el estado del sitio; con ese resultado puede prepararse el material de pre-mantenimiento para el cliente.

## Capacidades verificadas — 2026-09-28

### MCP

- Endpoint oficial alcanzable y protegido por OAuth 2.1: `POST https://mcp.modulards.com/mcp` sin autorización responde `401` con `WWW-Authenticate: Bearer realm="mcp"` y resource metadata.
- Metadata pública: `GET https://mcp.modulards.com/.well-known/oauth-protected-resource` responde `200` con `resource: https://mcp.modulards.com`, `authorization_servers: ["https://mcp.modulards.com"]` y `scopes_supported: ["mcp:use"]`.
- Autorización OAuth completada y verificada; el token vive en el almacén del cliente (por ejemplo `mcp-auth.json` en el directorio de datos de usuario de Kilo), fuera del proyecto.
- Discovery ejecutado: el servidor expone un conjunto amplio de tools por dominios — organizaciones/equipos, sitios (estado, salud, conexión, mantenimiento, notas, etiquetas, uptime, certificado), inventario y actualizaciones (`site-items-*`), componentes/gestión (`components-*`), backups y restauraciones, broken links, uptime, vulnerabilidades, presets, tareas y skills internas de ayuda (`skills-index`/`skills-show`).
- Prueba de solo lectura ejecutada sin escrituras: organización activa, listado de sitios con contadores de actualizaciones y vulnerabilidades, resumen de flota y pendientes por sitio (`organizations-index`, `sites-index`, `site-items-summary`, `site-items-index`, `skills-show`).
- En la fecha de la prueba no se observó un dominio de reportes entre las tools descubiertas: coherente con «reportes, interfaz programática pendiente de confirmar».

### API

- API oficial pendiente de verificar. No se documentan endpoints ni autenticación hasta disponer de documentación oficial o acceso comprobable.

### Solo panel / pendiente

- Reportes de mantenimiento y pre-mantenimiento: exposición programática pendiente de confirmar.

Actualizar esta sección con fecha tras cada discovery; no convertirla en regla permanente.

## Registro

Registrar en `06-implementacion/` la configuración no secreta, las tools reales descubiertas, su clasificación lectura/escritura y el resultado de la verificación. Nunca secretos.

## Fallback

Sin Modular DS, el mantenimiento se resuelve con la alternativa del stack (ManageWP u otra), con el canal WordPress habitual o con el procedimiento manual documentado. La ausencia del MCP no bloquea el diseño del mantenimiento, solo la ejecución remota por ese canal.
