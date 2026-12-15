---
name: preparar-entorno-wordpress
description: Preparar mediante cambios autorizados un entorno WordPress ejecutable, sus unidades propias y canales técnicos para implementar.
---

# Preparar Entorno WordPress

Skill mutante. Instala, configura o modifica entorno/archivos dentro del alcance autorizado. Para viabilidad sin cambios usar `diagnosticar-entorno-wordpress` y reutilizar su evidencia.

## Inputs obligatorios

- Entorno objetivo y existencia de datos vivos.
- Alcance autorizado.
- Arquitectura y stack validados cuando se busca implementar.
- Unidad propia local/remota.
- Accesos disponibles y plan de rollback.

Inputs selectivos: inventario de accesos, plan de intervención en web existente y diagnóstico read-only previo, solo si aplican. Leer `sistema-lmb/documentos/operativa/entorno-wordpress.md`; para operaciones de mantenimiento, `sistema-lmb/documentos/operativa/mcp-modular-ds.md`.

## Proceso

1. Confirmar autorización y entorno; preferir staging/clon, después subdominio dev, dominio protegido y local según viabilidad.
2. Reutilizar configuración existente; no crear sistemas paralelos.
3. Usar `configurar-entorno-desarrollo` si faltan `web/` o plugin propio.
4. Preparar runtime WordPress real o canal remoto verificado capaz de ejecutar y comprobar PHP.
5. Configurar cada mapeo de unidad mediante `configurar-sincronizacion-archivos` o `configurar-despliegue-ftp`.
6. Ejecutar pruebas reversibles dentro de la unidad.
7. Configurar MCP/SSH/WP-CLI únicamente si la tarea los requiere; consultar la referencia técnica correspondiente.
8. Repetir únicamente las comprobaciones afectadas en lectura; no rehacer todo el diagnóstico.
9. Escribir `06-implementacion/entorno-tecnico.md` y derivar veredictos.

## Veredictos

`listo_para_php: si` requiere runtime WordPress/PHP real accesible o canal remoto verificado que ejecute y compruebe PHP.

`listo_para_implementacion: si` exige además:

- arquitectura y stack validados;
- entorno y datos vivos identificados;
- lectura y escritura verificadas;
- unidad propia y mapeo exactos;
- rollback definido;
- autorización vigente para la operación prevista.

Git remoto, GitHub, MCP, SSH, WP-CLI y automatización son capacidades independientes salvo que la implementación concreta dependa de ellas.

Esta skill no instala ni administra n8n. Si una automatización validada necesita una instancia inexistente, tratar `preparar-entorno-n8n` como una operación separada y autorizada.

## Web existente

El alcance de intervención debe estar validado. Producción con datos vivos requiere lotes definidos, autorización, backup y rollback proporcional. Esta skill no clona, migra ni transforma DB/uploads salvo que ese trabajo esté explícitamente incluido y gobernado por un plan específico; no importa el sitio completo a `web/`.

## Output

`06-implementacion/entorno-tecnico.md` registra evidencias, entorno, runtime, unidades, mapeos, pruebas, permisos, capacidades, veredictos, bloqueos y advertencias; nunca secretos. Actualizar estado solo si se alcanza un checkpoint real.
