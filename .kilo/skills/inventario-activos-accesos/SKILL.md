---
name: inventario-activos-accesos
description: Registrar activos y accesos mínimos para detectar el modo de trabajo sin pedir secretos ni diagnosticar sistemas.
---

# Inventario De Activos Y Accesos

## Responsabilidad

Skill de coordinación del Jefe de Proyecto cuando falta contexto operativo que condiciona la siguiente decisión. Puede generar o actualizar el inventario porque es memoria operativa, no una especialidad. No configura accesos, no prueba conexiones y no realiza diagnóstico técnico. Aplica la entrada de `sistema-lmb/metodo/recorrido-proyecto.md`; una conversación exploratoria o microcambio no exige un inventario.

## Output

`00-proyecto/inventario-activos-accesos.md`, solo si aporta contexto operativo reutilizable. Si ya existe otra fuente vigente, actualizarla/referenciarla sin duplicar tablas ni exigir migración.

## Recogida Focalizada

Partir de lo que el usuario ya explicó. Preguntar en un bloque breve solo los huecos necesarios:

- producto, documentos, código, prototipo o entorno existentes que sean pertinentes al encargo;
- ubicación o identificador conocido: workspace, repositorio, URL, dispositivo u otro soporte;
- responsable de cada activo;
- acceso y entorno necesario para el siguiente paso, sin pedir herramientas que no aplican;
- presencia de datos vivos y backup/recuperación si la operación puede afectarlos;
- fuentes de resultados o servicios externos que la decisión requiere; proponer acceso útil aunque el usuario no conozca su nombre técnico.

Dominio/hosting, administrador WordPress, SFTP, WP-CLI, MCP/Abilities y mantenimiento son ejemplos condicionales para un componente web/WP ya existente o elegido, no filas obligatorias. Registrar staging, clon o entorno local pertinente cuando haga falta probar. No elegir tecnología por completar el inventario.

Si una oportunidad de automatización ya está confirmada, registrar n8n u otros sistemas implicados en `Servicios externos relevantes`, incluida la existencia de instancia y MCP como `no_confirmado` cuando corresponda. No preguntar por ellos durante el alta por si acaso.

No solicitar contraseñas, tokens, claves ni secretos. No interpretar silencio como inexistencia.

## Estados

Usar:

- `disponible`;
- `acceso_recibido`;
- `pendiente_del_cliente`;
- `pendiente_de_crear`;
- `no_confirmado`;
- `no_aplica`.

Para existencia o clasificación puede usarse `si`, `no` o `no_confirmado`.

## Documento

Mantener el inventario conciso y verificable:

```markdown
# Inventario de Activos y Accesos

## Resumen
- Estado: parcial | completo
- Actualizado: YYYY-MM-DD

## Activos
| Activo | Existe | Responsable | Acceso | Notas |
|---|---|---|---|---|
| [Solo activo pertinente conocido o pendiente necesario] | | | | |

## Entorno pertinente
- Situación y ubicación: [lo conocido; desconocimiento explícito]
- Entorno de prueba: no_confirmado
- Datos vivos: no_confirmado
- Recuperación/backup: no_confirmado

## Accesos técnicos
| Canal | Estado | Notas |
|---|---|---|
| [Solo canal requerido por la siguiente operación] | no_confirmado | |

## Servicios externos relevantes
| Servicio | Estado | Responsable | Notas |
|---|---|---|---|

## Pendientes
- [ ] [pendiente]
```

No duplicar diagnósticos ni detalles que correspondan a artefactos especializados. Omitir secciones/filas sin utilidad; disponibilidad declarada no acredita conexión comprobada ni autorización de escritura.

## Detección Y Siguiente Paso

- Idea o producto aún por construir: devolver `modo: proyecto_nuevo`, sin equiparar falta de web con falta de producto.
- Producto/aplicación ya existente: devolver `modo: proyecto_existente`; `web_existente` si la intervención se refiere a ese sitio. Tener una URL no obliga a activar `auditar-web-existente` ni implica que WordPress esté elegido.
- Petición acotada que no exige flujo completo: devolver `modo: tarea_puntual` con los artefactos relevantes.
- Evidencia insuficiente: devolver `modo: no_confirmado`, preguntar solo el dato decisivo si bloquea el siguiente paso y no asumir. Trabajo seguro independiente puede continuar.

La intención y siguiente paso proceden de la fuente común: explorar/ejecutar/vender/mejorar/personal no se deducen automáticamente del activo técnico. Auditoría/estrategia reutilizan lo disponible y se profundizan solo donde haga falta.

El Jefe continúa con la skill orquestadora correspondiente solo si la petición la necesita. Un ajuste o tarea acotada puede resolverse directamente con el contexto suficiente.

## Estado

Actualizar el estado directamente si el inventario establece un checkpoint relevante. Registrar solo modo, estado del inventario, última decisión y siguiente paso; no copiar tablas ni accesos al estado raíz.

## Completitud

El inventario puede quedar `parcial` sin bloquear trabajo de bajo riesgo. Solo bloquea cuando falta el dato necesario para detectar el modo o autorizar una operación con riesgo real.
