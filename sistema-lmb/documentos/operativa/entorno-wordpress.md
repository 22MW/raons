---
description: Contrato técnico condicional para diagnosticar, preparar y mapear entornos WordPress.
---

# Operativa de Entorno WordPress

## Alcance

Referencia común de `diagnosticar-entorno-wordpress`, `preparar-entorno-wordpress`, `configurar-entorno-desarrollo`, sincronización y FTP. No autoriza operaciones.

## Separación de capacidades

### Diagnóstico read-only

Evalúa viabilidad sin efectos laterales sobre el sistema auditado. Puede guardar el informe local pertinente, pero no cambia opciones, instala/activa, sube pruebas ni usa ejecución PHP genérica. Si una condición solo puede demostrarse escribiendo, queda `no_verificada`.

### Preparación mutante

Crea/configura runtime, archivos, mapeos o canales. Requiere alcance y autorización explícitos, entorno seguro y rollback. Al terminar se verifica de nuevo en lectura.

`configurar-entorno-desarrollo` solo crea estructura local versionable; no equivale a WordPress operativo.

## `web/` y runtime real

`web/` contiene unidades propias desplegables. No contiene por defecto WordPress core, DB, `wp-config.php`, uploads ni terceros.

Un entorno WordPress ejecutable requiere:

- core WordPress;
- PHP y DB compatibles;
- servidor web/URL;
- `wp-config.php`;
- acceso admin o canal remoto suficiente;
- capacidad de ejecutar y comprobar el código afectado.

Git no sustituye el runtime.

## Entornos

Preferencia: staging/clon oficial → subdominio de desarrollo → dominio protegido sin actividad → local viable. Producción con datos vivos requiere alcance definido, backup, autorización y rollback proporcional. La ausencia de staging bloquea operaciones con riesgo real, no diagnósticos de lectura.

## Unidades propias

Solo se gestionan unidades explícitas:

```text
web/wp-content/themes/[tema-propio]/
web/wp-content/plugins/[plugin-propio]/
web/wp-content/mu-plugins/[unidad-propia]/
```

`languages/` solo si el proyecto posee los archivos concretos. Nunca incluir por defecto core, uploads, caché, upgrade, backups, plugins/temas de terceros, DB ni datos vivos.

## Contrato de mapeo

Cada unidad declara:

- ruta local exacta bajo `web/wp-content/`;
- ruta remota equivalente bajo `wp-content/`;
- entorno y protocolo;
- dirección de transferencia;
- exclusiones;
- borrado desactivado por defecto;
- prueba reversible dentro de la misma unidad;
- rollback.

No usar raíz, `.`, `web/`, `web/wp-content/` ni carpetas contenedoras como origen automático. Las exclusiones no corrigen un origen demasiado amplio.

## Prueba reversible

Con autorización: crear archivo temporal dentro de la unidad, transferir, releer ubicación/contenido, retirar local/remoto y comprobar que no se tocaron otras unidades. Si depende de acción manual, registrar `pendiente_de_prueba_manual`; no fingir éxito.

## Veredictos

`listo_para_php: si` exige runtime WordPress/PHP real o canal remoto previamente verificado capaz de ejecutar y comprobar PHP.

`listo_para_implementacion: si` exige además:

- arquitectura/stack aplicables validados;
- entorno y datos vivos identificados;
- lectura y escritura verificadas para el cambio;
- unidad/mapeo explícitos;
- rollback definido;
- autorización vigente.

GitHub, MCP, SSH, WP-CLI o automatización no son requisitos universales; solo bloquean si la tarea depende de ellos. Una instancia n8n es infraestructura externa y se prepara mediante `preparar-entorno-n8n`, no como efecto colateral de preparar WordPress.

## Datos vivos y publicación

Transferir archivos no sincroniza DB, uploads, pedidos, usuarios, formularios, reservas, suscripciones, membresías ni opciones. Toda operación sobre esos datos necesita plan específico. El deploy se valida por manifiesto mediante `validar-deploy`.

## Evidencia y documentación

Registrar en `06-implementacion/entorno-tecnico.md` solo evidencias demostradas, declaración del usuario y no verificados; nunca secretos. `estado-proyecto.md` recibe checkpoints, no intentos internos.
