# Conexion MCP Y Credenciales

Referencia portable de [implementar-automatizacion-n8n](../SKILL.md). No ejecutar cambios de infraestructura ni operaciones de negocio por seguir esta guia.

## Tres Conexiones Independientes

| Conexion | Finalidad | Credencial habitual |
|---|---|---|
| Kilo -> MCP de n8n | Descubrir y administrar recursos permitidos | OAuth preferido; token solo si hace falta |
| Workflow n8n -> API de IA | Ejecutar inferencia | Credencial de API del proveedor en n8n |
| Workflow n8n -> WordPress/otro destino | Leer y escribir datos del negocio | Credencial de la aplicacion en n8n |

Conectar Kilo por OAuth no proporciona las otras dos credenciales ni las de un MCP WordPress. La visibilidad de herramientas tambien puede depender de roles, proyecto, scopes y version.

## MCP Oficial Con OAuth

1. Verificar HTTPS y host exacto, sin deducir como esta instalado el servidor. No modificar Docker/proxy/DNS por inercia.
2. Confirmar que la instancia ofrece MCP a nivel de instancia y la ruta oficial documentada para su version.
3. Pedir al usuario que active MCP en la interfaz de n8n. No habilitar automaticamente todos los workflows, agentes ni recursos nuevos.
4. Revisar la configuracion cargada por Kilo antes de anadir entradas duplicadas. Priorizar el alcance de proyecto salvo peticion de configuracion global.
5. Configurar una entrada sin secretos, ajustada al schema de la version del cliente:

```json
{
  "mcp": {
    "n8n": {
      "type": "remote",
      "url": "https://n8n.example.com/mcp-server/http",
      "oauth": {},
      "enabled": true,
      "timeout": 30000
    }
  }
}
```

6. Comprobar que no quede un header Bearer heredado incompatible con OAuth. Si se usa un token por necesidad, configurarlo mediante un mecanismo privado externo; no ponerlo en este ejemplo ni en el proyecto.
7. Iniciar OAuth desde Kilo y dejar al usuario iniciar sesion y aprobar en el navegador. PKCE, `state` y callback los genera el cliente; no construir un enlace estatico a mano.
8. Revisar scopes y callbacks. No ampliar una allowlist para resolver un error sin averiguar la URL real del cliente. Una URL loopback observada en un cliente no se convierte en valor universal.
9. Verificar autenticacion y herramientas en el cliente que se va a usar. Reconectar o recargar la extension cuando conserve un estado anterior.

### Si No Se Abre El Navegador

Cuando este instalado el CLI compatible, desde el proyecto:

```powershell
kilo mcp auth n8n
kilo mcp list
kilo mcp auth list
```

`n8n` es el nombre de la entrada, no un nombre reservado. Comprobar `kilo mcp auth --help` si cambian las opciones. El comando de autenticacion puede mostrar un enlace oficial efimero para abrir manualmente en el mismo equipo; mantener vivo el proceso que espera el callback. No persistir enlaces de autorizacion, codigos ni tokens. Si caduca, iniciar una autenticacion nueva.

No asumir que el CLI y la extension comparten el mismo almacen en todas las instalaciones. Un `connected (OAuth)` del CLI no demuestra por si solo que las herramientas esten cargadas en el chat de VS Code.

### Discovery Sin Efectos De Negocio

Consultar herramientas/recursos del servidor y distinguir lectura, escritura, ejecucion, publicacion y borrado. Usar las herramientas MCP disponibles, no un agente LLM que adivine el catalogo. No fijar un numero de herramientas ni contar como disponibles las de una documentacion mas nueva.

Si se necesita diagnostico de protocolo autorizado, `initialize`, `tools/list` y listados de recursos no equivalen a `tools/call` sobre una operacion de negocio. No crear automatizaciones de prueba cuando solo se autorizo conectar. No extraer credenciales del almacen para copiarlas a scripts o logs; un permiso denegado no se sortea usando transporte directo.

## API De IA En n8n

1. Verificar cuenta, producto contratado, disponibilidad de API, condiciones de uso, cuota y modalidad. Una suscripcion de chat no implica saldo de API; tampoco cualquier API admite usos ilimitados.
2. Si se usa **Bearer Auth**, pegar solo la API key en el campo de token. n8n anade `Authorization: Bearer ...`.
3. Si se usa **Header Auth**, nombre `Authorization` y valor `Bearer <credencial configurada externamente>` dentro de la interfaz segura, nunca en codigo o documentos.
4. Guardar en n8n con nombre claro y listar su referencia no secreta. Un registro de credencial no demuestra que la clave funcione: comprobarlo con una llamada limitada y autorizada.
5. No poner una API key en expresiones, query strings, prompts, configuracion de nodos o exports para evitar crear una credencial.

En OpenCode Go verificar el catalogo y protocolo antes de elegir URL/modelo; ver [IA y contratos JSON](ia-y-contratos-json.md). No descartar o cambiar el proveedor pedido sin comprobar compatibilidad; no suplantar un cliente de programacion para eludir restricciones del plan.

## WordPress

1. Confirmar el sitio exacto y un usuario tecnico con las capacidades necesarias. No empezar con administrador por defecto.
2. En el perfil de **ese mismo usuario**, generar una contrasena de aplicacion revocable con nombre identificable.
3. En la credencial WordPress de n8n: URL raiz del sitio, nombre real de acceso o email compatible y contrasena de aplicacion. No usar el nombre visible, alias ni asumir `admin`.
4. Los espacios normales que agrupan las contrasenas de aplicacion son admitidos por WordPress; no convertir a Base64 ni anadir `Bearer` al campo password. No usar la contrasena habitual del panel.
5. Mantener la validacion TLS activa. Probar un endpoint de lectura autenticada adecuado; comprobar el detalle del error, no solo "Could not connect".
6. Un nodo nativo puede validar contra un recurso que tenga permisos distintos del CPT o los medios. La prueba de conexion no acredita todas las operaciones posteriores; tampoco justifica subir el rol sin diagnosticarlo.

| Senal | Comprobar primero |
|---|---|
| MCP disabled | Activacion MCP en la instancia, no el token |
| No abre OAuth | CLI compatible, proceso de callback vivo y navegador del mismo equipo |
| WordPress 401: usuario desconocido | Login/email real, mismo usuario de la app password y sitio correcto |
| WordPress 401: credenciales invalidas | App password vigente, autenticacion y paso del header por el proxy |
| WordPress 403 | Capacidades, politica REST, WAF y acceso a esa operacion |
| Error TLS/timeout | Red desde el servidor n8n, certificado y proxy; no desactivar SSL a ciegas |

No pedir al usuario que pegue contrasenas, claves, cookies ni headers completos al compartir un error.

## Fuentes A Revalidar

- [n8n: MCP a nivel de instancia](https://docs.n8n.io/connect/connect-to-n8n-mcp-server/)
- [Kilo: MCP en VS Code](https://kilo.ai/docs/automate/mcp/using-in-kilo-code)
- [Kilo: MCP en CLI](https://kilo.ai/docs/automate/mcp/using-in-cli)
- [n8n: credenciales WordPress](https://docs.n8n.io/integrations/builtin/credentials/wordpress/)

Las versiones y la interfaz real prevalecen sobre estas rutas y ejemplos.
