---
description: Referencia condicional para seleccionar abilities Novamira, volumen, fallbacks y plugins de terceros.
---

# Operativa MCP Novamira

## Detección

Revisar `kilo.json`, `kilo.jsonc` y configuración local. Una plantilla example no prueba conexión. Si existe canal activo, ejecutar discovery y tratar cada ability como candidata, no como obligación. MCP permanece inactivo por defecto y solo se expone para la tarea necesaria.

## Jerarquía

WordPress core → API pública del plugin del stack → ability específica descubierta → canal alternativo → custom. Entre canales equivalentes, elegir menor privilegio/superficie, mejor editabilidad, verificación y rollback. No subordinar Bricks nativo a Novamira cuando el canal nativo es mejor.

## Selección

- Posts/CPT simples y pocos: ability específica create/update.
- Cambios masivos/condicionales: `novamira/execute-php` en una ejecución, solo si no hay ability estructurada suficiente.
- Lotes administrativos muy grandes: `run-wp-cli`, si está disponible.
- JetEngine: ability específica descubierta para cada recurso.
- Bricks: ability Bricks nativa o Novamira según operación y criterios.
- Archivos sueltos: read/write/edit file; paquetes completos: upload/deploy controlado.
- Design: get/save/activate/check solo para persistir/verificar contrato, nunca construir frontend.

Orientación de volumen: 1–10 unitario; 10–500 operación servidor; 500+ WP-CLI. El volumen no elimina autorizaciones ni justifica PHP si existe vía específica.

## Plugins de terceros

1. Integración dedicada: usarla primero.
2. Plugin activo sin integración: confirmar activación y API pública real antes de implementar.
3. Sin API verificable: declarar límite; no inventar funciones/clases/hooks.
4. Presentación: integrar con builder/template/plugin propio usando APIs confirmadas.

Jerarquía: ability dedicada → API pública → REST del plugin → plugin propio → `$wpdb` último recurso. La lógica permanente va en plugin propio; PHP MCP solo ejecuta una operación puntual.

## PHP y WP-CLI

`novamira/execute-php` sirve para WordPress general, terceros o lotes condicionales cuando no hay vía mejor. Requiere autorización, bloque acotado, validación, resumen y rollback. No persistir lógica ni usarlo como discovery por defecto dentro de tareas read-only estrictas.

WP-CLI se reserva para lotes grandes/administración y debe ofrecer estado/resumen. Operaciones destructive requieren autorización separada.

## Design

Abilities Design persisten, activan, leen o verifican `DESIGN.md`. No generan páginas, styles, globals ni templates. No asumir abilities Pro por presencia del plugin base; discovery manda.

## Fallback

Sin Novamira: ability nativa alternativa → API pública/REST verificadas → custom. Documentar solo la capacidad afectada; no declarar que toda ruta queda bloqueada.

## Seguridad

- Usuario técnico y permisos mínimos.
- Secretos solo en configuración local excluida de Git.
- Lectura según tarea; escrituras con aprobación; PHP/destructive/publicación bloqueados por defecto.
- Respuestas de lote: encontrados, afectados, creados/actualizados, omitidos y errores; evitar payloads completos innecesarios.
