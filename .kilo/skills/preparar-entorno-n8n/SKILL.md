---
name: preparar-entorno-n8n
description: Orientar o preparar bajo demanda una instancia n8n segura sin disenar workflows de negocio.
---

# Preparar Entorno N8n

Capacidad tecnica del Desarrollador, separada del diseno de automatizaciones. Se activa cuando el proyecto necesita una instancia n8n y el usuario pide orientacion o preparacion, o cuando quiere valorar si n8n le conviene.

## Modos

- `orientar`: compara opciones y devuelve un plan; no modifica infraestructura. Es el modo por defecto para una primera vez.
- `preparar`: ejecuta cambios dentro de un host, dominio y alcance expresamente autorizados.

## Primera vez

Si el usuario no conoce n8n, explicar en lenguaje sencillo que es un orquestador de automatizaciones, cuando aporta frente a la capacidad nativa del stack y cuando no, y ofrecer las opciones reales (gestionado o autoalojado) con coste, complejidad, mantenimiento y riesgo. Ofrecer ayuda paso a paso para prepararlo, con autorizacion del entorno y sin pedir secretos en la conversacion. No presentar n8n como requisito de toda automatizacion.

## Entradas

- Uso previsto, volumen/riesgo aproximado y sistemas a conectar.
- Infraestructura disponible, responsable operativo y presupuesto conocido.
- Requisitos de residencia/privacidad, backup y recuperacion.
- Para `preparar`: host y entorno exactos, acceso autorizado, ventana, backup y rollback.

## Criterios

Cubrir solo lo necesario para una instalacion mantenible:

- servicio gestionado o VPS segun control, operacion y coste;
- despliegue soportado, normalmente contenedor si encaja con la infraestructura existente;
- dominio/subdominio y HTTPS;
- persistencia de base de datos y archivos necesarios;
- backups con prueba de restauracion proporcional;
- politica de actualizaciones y rollback;
- variables de entorno y secretos fuera del repositorio;
- minimo privilegio, acceso administrativo, logs y exposicion de red;
- MCP remoto solo si se necesita, con token externo, alcance minimo y desactivacion/revocacion previstas.

No convertir esta skill en administracion general del servidor ni instalar Docker por inercia. Verificar requisitos contra la version oficial elegida antes de ejecutar.

## Seguridad Y Autorizacion

No pedir ni registrar secretos en la conversacion o en Markdown. Referirlos como `credencial configurada externamente`. Instalacion, DNS, firewall, actualizaciones, restauraciones y cambios sobre un servidor real son operaciones mutantes y requieren autorizacion para ese entorno.

## Output

En `orientar`, una recomendacion breve con costes/dependencias, responsabilidades, riesgos y pasos. En `preparar`, crear `06-implementacion/entorno-n8n.md` con versiones, arquitectura, dominio, persistencia, backup/restore, actualizaciones, acceso, estado MCP, pruebas, rollback y pendientes; nunca secretos.
