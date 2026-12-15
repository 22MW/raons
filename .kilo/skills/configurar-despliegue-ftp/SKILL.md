---
name: configurar-despliegue-ftp
description: Configurar y probar un canal SFTP/FTPS/FTP para publicar una unidad propia WordPress exacta.
---

# Configurar Despliegue FTP

Configura el canal de publicación de una unidad propia WordPress. No realiza el deploy final ni sincroniza carpetas contenedoras; para otro tipo de entrega se usa `implementar-incremento` con su contrato de destino.

## Inputs

- Entorno, protocolo disponible y raíz WordPress remota.
- Unidad propia local y destino equivalente exactos.
- Herramienta cliente.
- Credenciales en configuración local excluida de Git.

Leer `sistema-lmb/documentos/operativa/entorno-wordpress.md`. Para publicar después se requieren `validar-deploy` y `desplegar`.

## Mapeo

```text
web/wp-content/themes/[tema]/        -> [wp]/wp-content/themes/[tema]/
web/wp-content/plugins/[plugin]/     -> [wp]/wp-content/plugins/[plugin]/
web/wp-content/mu-plugins/[unidad]/  -> [wp]/wp-content/mu-plugins/[unidad]/
```

Una configuración por unidad. Prohibidos `.`, raíz, `web/`, `web/wp-content/` y destinos ambiguos.

## Configuración segura

- Preferir SFTP. En Natizyskunk.sftp, FTPS usa `protocol: "ftp"` con `secure`; no `protocol: "ftps"`.
- `uploadOnSave`, watcher y `autoDelete`: `false` por defecto.
- Declarar host, puerto, protocolo, `context`, `remotePath`, exclusiones y política de borrado.
- No guardar passwords ni Application Passwords en archivos versionados.
- Las exclusiones protegen la unidad; no permiten usar un contexto padre.

## Prueba reversible

1. Validar el mapeo de la misma unidad y el manifiesto temporal que se probará; no reutilizar una validación de otra superficie.
2. Subirlo, releer ubicación y contenido, y eliminarlo en local/remoto.
3. Verificar que no se alteraron otras unidades ni se creó `web/` en remoto.
4. Si la herramienta solo puede ser operada por el usuario, dejar `pendiente_de_prueba_manual`; no afirmar verificación.

Producción requiere autorización explícita incluso para la prueba.

## Output

Actualizar `06-implementacion/despliegue-ftp.md` sin secretos:

- entorno y herramienta;
- protocolo;
- unidad local/remota exactas;
- automatismos y borrado;
- exclusiones;
- prueba y estado;
- rollback, bloqueos y riesgos.
