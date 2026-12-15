---
name: configurar-sincronizacion-archivos
description: Configurar sincronización de desarrollo para unidades propias WordPress sin convertirla en publicación de producción.
---

# Configurar Sincronización de Archivos

Mantiene una sincronización acotada entre una unidad propia WordPress local y un entorno de desarrollo o staging. Producción sigue el flujo `validar-deploy` → `desplegar`. No es un mecanismo general de entrega para aplicaciones, CLI o servicios.

## Inputs

- `06-implementacion/entorno-tecnico.md`, si existe.
- Entorno, protocolo, herramienta y acceso disponibles.
- Una o más unidades propias exactas y sus destinos equivalentes.

Leer `sistema-lmb/documentos/operativa/entorno-wordpress.md`.

## Unidades

Solo tema, plugin o mu-plugin propios bajo `web/wp-content/`. No sincronizar core, uploads, cachés, backups, logs, dependencias, secretos, DB ni unidades de terceros. `wp-content/languages` solo si el proyecto es owner de esos archivos y se declara expresamente.

Cada unidad tiene configuración independiente. `context` apunta a esa unidad; `remotePath`, a su carpeta remota equivalente. Un watcher `**/*` solo es válido relativo a ese contexto exacto.

## Protocolo

- SFTP preferente.
- FTPS explícito/implícito solo si la herramienta lo soporta y se verifica.
- FTP únicamente si no hay transporte seguro y el riesgo está aceptado.
- En Natizyskunk.sftp, FTPS se representa con `protocol: "ftp"` y `secure`; no inventar `protocol: "ftps"`.

Automatismos y borrado permanecen desactivados por defecto.

## Proceso

1. Inspeccionar configuración existente. Sincronización de desarrollo y publicación pueden coexistir solo si cada una tiene unidad, entorno y dirección inequívocos; no reutilizar una configuración ambigua para ambas.
2. Definir mapeo, exclusiones y dirección de sincronización.
3. Guardar secretos solo en configuración local excluida de Git.
4. Probar dentro de la misma unidad: subir, releer y retirar archivo temporal.
5. Si no hay canal ejecutable, dejar prueba manual pendiente.
6. Documentar alcance y rollback en `06-implementacion/entorno-tecnico.md`.

## Estados

`no_configurada`, `configurada`, `pendiente_de_prueba_manual`, `verificada_por_usuario`, `verificada_automaticamente`, `fallida`.

## Límites

No publicar producción, no clonar WordPress, no transferir DB/uploads y no activar auto-delete. Cualquier publicación usa un manifiesto nuevo validado.
