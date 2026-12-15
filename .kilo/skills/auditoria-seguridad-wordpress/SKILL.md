---
name: auditoria-seguridad-wordpress
description: Revisar en solo lectura señales de seguridad de un WordPress heredado mediante checklist trazable, sin pentest.
---

# Auditoría de Seguridad WordPress

Checklist de web existente. No explota vulnerabilidades, no escanea malware ni consulta CVE por defecto. No modifica el sistema auditado; sí guarda su informe local.

## Inputs

- URL y accesos de lectura.
- Inventario de activos, si existe.
- Entorno y presencia de datos vivos.

## Read-only estricto

Canales permitidos: HTTP/REST lectura, admin lectura, filesystem lectura, WP-CLI lectura y abilities declaradas read-only. No usar `execute-php`, archivos de prueba ni cambios temporales. Etiquetar método, confianza (`confirmado`, `inferido`, `no_verificado`) y severidad.

## Checklist

- Versiones/actualizaciones de WP, PHP, DB, tema y plugins; fuentes públicas solo cuando sean verificables.
- Administradores, login `admin`, roles elevados y Application Passwords sin revelar valores, emails, hashes ni credenciales.
- Constantes de debug, edición/mods, SSL y actualizaciones; keys/salts solo como presentes/no verificables.
- HTTPS, redirección y cabeceras como señales contextuales, no requisitos universales.
- Permisos, debug.log público, residuos y archivos atípicos; no etiquetar malware sin evidencia.
- Backups: existencia, fecha y restauración probada por separado; plugin instalado no prueba backup válido.
- REST, XML-RPC, cron, rutas custom, webhooks y formularios expuestos.

Un prefijo distinto de `wp_` se registra como dato, no como control de seguridad efectivo.

## Output

`00-proyecto/auditoria-web-existente/auditoria-seguridad.md` incluye aviso de alcance, resumen por severidad, hallazgos con evidencia/confianza, remediación sugerida, responsable, coste/riesgo, verificación, P0/P1/P2, bloqueos y limitaciones.

Las remediaciones son input del plan; no autorizan ni ejecutan cambios. Hosting, WAF, certificados y reglas de servidor quedan asignados al responsable externo cuando corresponda.
