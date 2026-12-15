# Configuración de MCPs en Kilo

Configuración de Model Context Protocol para proyectos WordPress del Sistema LMB.

> Referencia dependiente de versión. Las URLs y ejemplos son candidatos, no capacidades certificadas: verificar documentación oficial, configuración cargada y discovery real del servidor antes de usarlos.

---

## Ubicación de la configuración

La configuración de proyecto que Kilo carga vive en la raíz como `kilo.json` o `kilo.jsonc`, o dentro de `.kilo/kilo.json` o `.kilo/kilo.jsonc`. También puede cargarse una configuración adicional mediante `KILO_CONFIG` o `KILO_CONFIG_CONTENT`.

```text
kilo.json / kilo.jsonc
```

Estos archivos siguen el esquema `https://app.kilo.ai/config.json` y pueden contener definiciones de servidores MCP locales y remotos. `kilo.local.jsonc` no es un nombre con autocarga especial: solo se usa si el profesional lo carga explícitamente, por ejemplo mediante `KILO_CONFIG`. Los secretos deben permanecer en variables de entorno, configuración global privada o un archivo local excluido y cargado de forma explícita.

Los MCP permanecen inactivos por defecto. Una definición reusable usa `"enabled": false` y solo se activa para una tarea concreta después de validar endpoint, credenciales, permisos y alcance.

---

## Estructura general

```jsonc
{
  "$schema": "https://app.kilo.ai/config.json",
  "mcp": {
    "jetengine": {
      "type": "remote",
      "url": "https://[dominio]/wp-json/jet-engine/v1/mcp/",
      "headers": {
        "Authorization": "Basic [usuario_application_password_base64]"
      },
      "enabled": false
    },
    "wordpress": {
      "type": "remote",
      "url": "https://[dominio]/wp-json/mcp/mcp-adapter-default-server",
      "headers": {
        "Authorization": "Basic [usuario_application_password_base64]"
      },
      "enabled": false
    },
    "woocommerce": {
      "type": "remote",
      "url": "https://[dominio]/wp-json/woocommerce/mcp",
      "headers": {
        "X-MCP-API-Key": "[consumer_key]:[consumer_secret]"
      },
      "enabled": false
    },
    "novamira": {
      "type": "remote",
      "url": "https://[dominio]/wp-json/mcp/novamira",
      "headers": {
        "Authorization": "Basic [usuario_application_password_base64]"
      },
      "enabled": false
    },
    "n8n": {
      "type": "remote",
      "url": "https://[servidor-n8n]/mcp-server/http",
      "headers": {
        "Authorization": "Bearer [TOKEN_N8N_CONFIGURADO_EXTERNAMENTE]"
      },
      "enabled": false
    },
    "modulards": {
      "type": "remote",
      "url": "https://mcp.modulards.com/mcp",
      "enabled": false
    }
  }
}
```

> **Nota:** Este archivo nunca debe contener credenciales reales en plantillas entregables. Usar siempre placeholders.

> **Importante:** que un MCP esté definido no implica que esté activo ni disponible en el sitio de destino. Activarlo deliberadamente y verificarlo siempre mediante discovery antes de asumir capacidades.

---

## MCP remoto con OAuth en Kilo

Kilo soporta servidores MCP remotos con autenticación OAuth 2.1: descubrimiento del servidor de autorización, registro dinámico del cliente cuando el proveedor lo permite, autorización en el navegador y token guardado fuera del repositorio. No se añaden credenciales al archivo:

```jsonc
{
  "mcp": {
    "proveedor-oauth": {
      "type": "remote",
      "url": "https://mcp.[proveedor]/mcp",
      "enabled": false
    }
  }
}
```

- `kilo mcp list` lista los servidores; `kilo mcp auth` inicia la autorización; la interfaz muestra `needs_auth` cuando falta autorizar.
- `"oauth": false` desactiva la detección automática para servidores que usan otro mecanismo, por ejemplo headers. El objeto `oauth` (`clientId`, `clientSecret`, `scope`) solo se usa cuando el proveedor exige registro previo.
- Nunca se guardan tokens, cookies ni secretos de sesión en `kilo.jsonc`, Markdown o prompts.
- La sintaxis de otros clientes (Cursor, VS Code Copilot, Claude Code, Codex) no es intercambiable con la de Kilo.

---

## WordPress MCP

| Aspecto | Detalle |
|---------|---------|
| `type` | `remote` |
| URL | `https://[dominio]/wp-json/mcp/mcp-adapter-default-server` |
| Autenticación | Basic Auth con usuario + Application Password en Base64 |
| Requisito | Plugin/adaptador MCP instalado y activo en WordPress |

### Funcionamiento

WordPress MCP expone únicamente las abilities registradas en el sitio y permitidas al usuario técnico. Puede aportar diagnóstico general si el adaptador y esas abilities existen, pero no se considera disponible de forma universal ni sustituye a `diagnosticar-entorno-wordpress`.

### Headers requeridos

```jsonc
"headers": {
  "Authorization": "Basic [usuario_application_password_base64]"
}
```

El valor de Authorization se genera codificando en Base64 la cadena `usuario:application_password`.

---

## Bricks Abilities mediante WordPress MCP Adapter

Bricks registra abilities `bricks/*` en WordPress Abilities API. El MCP Adapter las expone y el conector oficial local las presenta al cliente MCP.

| Aspecto | Detalle |
|---|---|
| `type` | `local` |
| Comando | `npx -y @automattic/mcp-wordpress-remote@latest` |
| Endpoint | `https://[dominio]/wp-json/mcp/mcp-adapter-default-server` |
| Autenticación | Usuario técnico + Application Password mediante variables del proceso |
| Requisitos | Bricks 2.4+, Abilities API activa y MCP Adapter conectado |

Configuración de referencia para Kilo:

```jsonc
{
  "mcp": {
    "bricks-wordpress": {
      "type": "local",
      "command": ["npx", "-y", "@automattic/mcp-wordpress-remote@latest"],
      "environment": {
        "WP_API_URL": "https://[dominio]/wp-json/mcp/mcp-adapter-default-server",
        "WP_API_USERNAME": "[usuario-tecnico]",
        "WP_API_PASSWORD": "[application-password]"
      },
      "enabled": false,
      "timeout": 10000
    }
  }
}
```

La conexión remota directa al endpoint solo se usa si se verifica compatible con la versión real de Kilo y del adapter. El conector local oficial es la referencia por defecto.

Para HTTPS local con certificado autofirmado puede añadirse `NODE_TLS_REJECT_UNAUTHORIZED: "0"` exclusivamente al entorno de este servidor MCP. Nunca configurarlo globalmente.

Prueba mínima:

1. `bricks/start-here`.
2. `bricks/get-mcp-version`.
3. `bricks/list-ability-status`.

Referencia operativa: `sistema-lmb/documentos/operativa/mcp-bricks.md`. Configuración y diagnóstico: skill `configurar-bricks-abilities`.

### Permisos Kilo para Bricks

Los nombres efectivos dependen del ID del servidor y de las herramientas descubiertas. Usar el patrón `{servidor}_{tool}` que muestre Kilo y ordenar reglas de amplia a específica:

```jsonc
{
  "permission": {
    "bricks-wordpress_*": "ask",
    "bricks-wordpress_bricks-get-design-context": "allow",
    "bricks-wordpress_bricks-get-mcp-version": "allow",
    "bricks-wordpress_bricks-execute-php": "ask"
  }
}
```

El ejemplo deja las operaciones MCP en `ask`. Los agentes del CORE pueden tener permisos amplios; aun así, `bricks-execute-php`, escrituras y operaciones destructivas solo se usan si el alcance y el entorno las autorizan. No hace falta editar permisos para una operación ya autorizada.

### Skills oficiales de Bricks en Kilo

Mantener el checkout oficial fuera del Core y fijado a una GitHub Release. Kilo puede cargarlo mediante un path adicional:

```jsonc
{
  "skills": {
    "paths": ["[ruta-local]/bricks-skills/skills"]
  }
}
```

- No copiar las skills oficiales a `.kilo/skills/`.
- No seguir `main` como canal operativo.
- Actualizar deliberadamente, registrar versión y reiniciar la sesión si el cliente usa caché.
- Las lecturas runtime del sitio prevalecen sobre schemas empaquetados.

---

## JetEngine MCP

| Aspecto | Detalle |
|---------|---------|
| `type` | `remote` |
| URL | `https://[dominio]/wp-json/jet-engine/v1/mcp/` |
| Autenticación | Basic Auth con usuario + Application Password en Base64 |
| Requisito | JetEngine instalado y addon MCP activo |

### Funcionamiento

JetEngine MCP permite gestionar la estructura dinámica del sitio: CPTs, CCTs, taxonomías, meta boxes, queries, relaciones y listings de JetEngine. Solo debe configurarse cuando JetEngine forma parte del stack aprobado del proyecto.

La existencia y el nombre de cada ability se confirman mediante discovery; no se deducen de esta lista funcional. Referencias: `sistema-lmb/documentos/operativa/mcp-jetengine.md`, `sistema-lmb/documentos/mcp-jetengine.md` y skill `implementar-backend-wordpress`.

### Headers requeridos

```jsonc
"headers": {
  "Authorization": "Basic [usuario_application_password_base64]"
}
```

### Observaciones

- La URL debe terminar obligatoriamente en `/wp-json/jet-engine/v1/mcp/`
- Sin la barra final, el endpoint no responderá correctamente
- El addon MCP de JetEngine debe estar habilitado en la configuración del plugin

---

## WooCommerce MCP

| Aspecto | Detalle |
|---------|---------|
| `type` | `remote` |
| URL | `https://[dominio]/wp-json/woocommerce/mcp` |
| Autenticación | Header `X-MCP-API-Key` con `consumer_key:consumer_secret` |
| Requisito | WooCommerce instalado con credenciales REST API válidas |

### Funcionamiento

WooCommerce MCP puede gestionar recursos de tienda cuando el sitio expone un endpoint compatible y el stack lo contempla. La URL, autenticación, abilities y permisos deben verificarse contra la instalación real; no se asume disponibilidad por tener WooCommerce activo.

### Header requerido

```jsonc
"headers": {
  "X-MCP-API-Key": "[consumer_key]:[consumer_secret]"
}
```

### Observaciones

- El valor del header usa dos puntos como separador entre consumer key y consumer secret
- Las credenciales REST API se generan desde WooCommerce > Ajustes > Avanzado > REST API
- Se deben incluir tanto la clave pública como el secreto

---

## N8n MCP

| Aspecto | Detalle |
|---------|---------|
| `type` | `remote` |
| URL | `https://[servidor-n8n]/mcp-server/http` |
| Autenticación | `Authorization: Bearer [TOKEN_N8N_CONFIGURADO_EXTERNAMENTE]` |
| Requisito | Instancia n8n y servidor MCP disponibles, con permisos mínimos para la tarea |

N8n solo se configura cuando existe una automatización validada o una inspección técnica autorizada. Antes de modificar, el Desarrollador debe descubrir tools/schemas, listar e inspeccionar workflows relevantes, detectar solapamientos y presentar el cambio. Si existe un workflow equivalente, se reutiliza o modifica; no se duplica.

El token real vive en variables de entorno, configuración global privada o archivo local excluido y cargado explícitamente. La documentación conserva únicamente `credencial configurada externamente` o placeholders. Referencia operativa: `sistema-lmb/documentos/operativa/mcp-n8n.md`; implementación: skill `implementar-automatizacion-n8n`.

---

## Modular DS MCP

| Aspecto | Detalle |
|---------|---------|
| `type` | `remote` |
| URL | `https://mcp.modulards.com/mcp` |
| Autenticación | OAuth 2.1 con la cuenta Modular DS; sin API key ni headers |
| Requisito | Cuenta Modular DS con sitios conectados; servidor accesible desde internet |

Modular DS es la recomendación principal LMB para mantenimiento y operación de sitios WordPress, no un requisito. El canal solo se configura cuando existe una necesidad real de mantenimiento y el stack o el encargo lo contemplan.

```jsonc
"modulards": {
  "type": "remote",
  "url": "https://mcp.modulards.com/mcp",
  "enabled": false
}
```

La autorización se completa en el navegador la primera vez (OAuth con registro dinámico del cliente). Si aún no existe, `kilo mcp auth` o el aviso `needs_auth` la inician; nunca se resuelve guardando credenciales en el archivo. VPN, cortafuegos o bloqueo de ventanas emergentes pueden impedir el flujo.

El MCP de Modular DS no expone en su documentación un catálogo estable de tools: descubrir las capacidades reales antes de usar, distinguir lectura de escritura y no inferir tools desde la interfaz web. Los reportes de mantenimiento y la API oficial están pendientes de verificación. Referencia operativa: `sistema-lmb/documentos/operativa/mcp-modular-ds.md`; skill: `mantenimiento-wordpress`.

El canal es multi-sitio: cada operación declara sus sitios exactos y ninguna acción masiva se ejecuta por inferencia.

---

## Reglas de seguridad

### Protección de credenciales

- **Nunca guardar credenciales reales en plantillas entregables.** Usar siempre placeholders como `[usuario]`, `[application_password_base64]`, `[consumer_key]`, `[consumer_secret]`
- **Nunca guardar claves activas en la configuración versionable.** `kilo.json`/`kilo.jsonc` contiene solo estructura y placeholders
- **Usar placeholders en toda la documentación.** Cuando se documenta la configuración, nunca mostrar credenciales reales
- **Revocar claves usadas en demos.** Si una clave o contraseña fue expuesta en una demo o sesión de entrenamiento, revocarla inmediatamente y generar nuevas credenciales
- **Guardar credenciales en un mecanismo local realmente cargado y excluido del control de versiones**, como variables de entorno, configuración global privada o un archivo indicado mediante `KILO_CONFIG`. `kilo.local.jsonc` no se carga automáticamente por su nombre

### Aplicación en plantillas entregables

Cuando se entrega una plantilla de configuración al profesional:

- Usar el nombre `kilo.example.jsonc`
- Todos los valores sensibles deben ser placeholders
- Incluir comentarios aclarando qué reemplazar
- Nunca entregar un archivo `kilo.jsonc` funcional con datos reales

---

## Reglas operativas para agentes

### Comprobación antes de implementar

Antes de ejecutar cualquier acción sobre WordPress, el agente debe comprobar qué MCPs están definidos y cuáles están realmente activos en las fuentes de configuración cargadas. No se debe asumir la existencia de ningún MCP ni activar uno solo porque aparezca en una plantilla.

### Principios de uso por MCP

| MCP | regla |
|-----|-------|
| WordPress MCP | Puede usarse para las abilities descubiertas cuando el adaptador y los permisos reales lo permiten |
| Bricks Abilities | Solo cuando Bricks está aprobado; usar ability específica, permisos mínimos y piloto |
| JetEngine MCP | Solo cuando JetEngine está aprobado en el stack. Usado para estructura dinámica |
| WooCommerce MCP | Solo cuando WooCommerce está aprobado en el stack. Usado para gestión de tienda |
| n8n MCP | Solo para automatizaciones validadas o inspección autorizada; buscar y reutilizar workflows antes de crear |
| Modular DS MCP | Solo con una necesidad real de mantenimiento u operación; discovery antes de usar y nada masivo por inferencia |

### Restricciones por stack

- **No asumir que WooCommerce existe** si WooCommerce no está en el stack aprobado del proyecto
- **No asumir JetEngine** si JetEngine no está en el stack aprobado del proyecto
- **No asumir Modular DS** ni ejecutar mantenimiento por rutina: su capacidad multi-sitio no autoriza actuar sobre todas las webs
- **WordPress MCP es un canal candidato, no un fallback universal.** Solo ofrece las abilities realmente registradas y autorizadas
- **MCP no sustituye arquitectura ni validación del sistema.**
- **MCP solo permite consultar o implementar sobre el sistema real al que está conectado.**
- **N8n MCP no convierte una propuesta en autorización de escritura.** Diseño, inspección y mutación son pasos distintos.

### Manejo de errores

- **Si un MCP falla, documentar el error con precisión** (mensaje de respuesta, código de estado, endpoint solicitado)
- **No simular verificación.** No inventar resultados ni asumir que todo funciona si no se pudo comprobar
- **Marcar la limitación** en la documentación del proyecto cuando un MCP no está disponible o no responde
- **No continuar con implementación simulada** si el diagnóstico de MCP es requerido y no se obtuvo respuesta válida

---

## Checklist de verificación MCP

Antes de considerar un MCP configurado y operativo, verificar cada uno de los siguientes puntos:

La activación es temporal y deliberada: partir de `enabled: false`, activar solo el servidor necesario, realizar la tarea autorizada y volver a desactivarlo cuando deje de ser necesario.

### 1. URL correcta

- [ ] La URL del endpoint coincide exactamente con el patrón esperado
- [ ] El dominio apunta al sitio correcto
- [ ] La ruta de la API no tiene errores tipográficos

### 2. Plugin activo

- [ ] El plugin o adaptador requerido está instalado
- [ ] El plugin está activado en el administrador de WordPress
- [ ] El addon específico (como MCP de JetEngine) está habilitado si aplica

### 3. Credenciales correctas

- [ ] Las credenciales de usuario son válidas y no han expirado
- [ ] El Application Password existe y tiene los permisos necesarios
- [ ] Las claves WooCommerce REST API tienen permisos de lectura y escritura según el uso previsto
- [ ] Las credenciales no han sido revocadas

### 4. Endpoint responde

- [ ] El endpoint responde con código 2xx (200, 201, etc.)
- [ ] No devuelve error 401 (no autorizado)
- [ ] No devuelve error 404 (endpoint no encontrado)
- [ ] El cuerpo de la respuesta tiene formato válido para el MCP

### 5. Permisos suficientes

- [ ] Las credenciales tienen permisos suficientes para las operaciones requeridas
- [ ] El usuario de WordPress asociado tiene el rol adecuado
- [ ] Las claves WooCommerce tienen permisos de lectura, escritura o ambos según necesidad

### 6. Conexión verificada

- [ ] Se realizó una prueba de conexión exitosa
- [ ] El MCP responde a una llamada de prueba sin errores
- [ ] Los datos devueltos son coherentes con el estado del sitio
- [ ] Se documentó la verificación en los artefactos del proyecto

### 7. Servidores OAuth (Modular DS y similares)

- [ ] El servidor declara `type: remote` y la URL oficial, sin credenciales ni headers en el archivo
- [ ] La autorización OAuth se completó en el navegador y el cliente muestra el servidor conectado
- [ ] No hay tokens, cookies ni secretos de sesión en ningún archivo versionable del proyecto
- [ ] El discovery devuelve tools/resources reales y están clasificadas por lectura, escritura y destructivas

---

## Ejemplo de kilo.example.jsonc completo

```jsonc
{
  "$schema": "https://app.kilo.ai/config.json",
  "mcp": {
    "wordpress": {
      "type": "remote",
      "url": "https://ejemplo.com/wp-json/mcp/mcp-adapter-default-server",
      "headers": {
        "Authorization": "Basic [BASE64_USUARIO_APPLICATION_PASSWORD]"
      },
      "enabled": false
    },
    "jetengine": {
      "type": "remote",
      "url": "https://ejemplo.com/wp-json/jet-engine/v1/mcp/",
      "headers": {
        "Authorization": "Basic [BASE64_USUARIO_APPLICATION_PASSWORD]"
      },
      "enabled": false
    },
    "woocommerce": {
      "type": "remote",
      "url": "https://ejemplo.com/wp-json/woocommerce/mcp",
      "headers": {
        "X-MCP-API-Key": "ck_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx:cs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      "enabled": false
    },
    "n8n": {
      "type": "remote",
      "url": "https://[servidor-n8n]/mcp-server/http",
      "headers": {
        "Authorization": "Bearer [TOKEN_N8N_CONFIGURADO_EXTERNAMENTE]"
      },
      "enabled": false
    },
    "modulards": {
      "type": "remote",
      "url": "https://mcp.modulards.com/mcp",
      "enabled": false
    }
  }
}
```

> **Advertencia:** Este ejemplo contiene credenciales ficticias y mantiene todos los MCP inactivos. Sustituir los placeholders mediante un mecanismo local seguro y activar únicamente el servidor requerido después de verificar alcance y permisos.
