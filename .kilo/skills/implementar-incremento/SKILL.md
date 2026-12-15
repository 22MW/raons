---
name: implementar-incremento
description: Aplicar un incremento autorizado de aplicación, CLI, servicio, web o integración de principio a fin, entendiendo flujo y consumidores, y verificando comportamiento, errores, datos y seguridad con pruebas proporcionales al riesgo, sin sustituir arquitectura ni diseño.
---

# Implementar Incremento

## Responsabilidad

Skill del Desarrollador para construir y verificar una parte autorizada del proyecto cuando no existe una especialización de medio, o cuando la especialización no cubre el cambio. Consume arquitectura y decisiones vigentes; no las redefine.

## Entender Antes De Editar

1. Trazar el flujo afectado: entrada, transformación, llamadas, persistencia o efectos y consumidores.
2. Localizar el impacto fuera del diff: llamadores, lectores/escritores de datos, configuración, exports, fixtures y tests.
3. Completar las adaptaciones que el cambio rompe, sin confundir una dependencia real con funcionalidad adicional.

Proporcionalidad: una errata o un ajuste literal de bajo riesgo no activa una investigación completa.

## Aplicar

Si durante desarrollo u operacion aparecen componentes nuevos, contrastarlos con `Editabilidad del contenido` aunque ya exista contrato y activar la deteccion continua de `definir-editabilidad`: desglosar datos segun contenido/renderer reales, mantener acuerdos y actualizar solo el modelo/consumidores afectados. No cerrar el modelo por haberse definido antes ni ampliar permisos o tocar datos vivos por iniciativa propia.

Para contenido gestionable consumir `Editabilidad del contenido` de la arquitectura vigente segun `definir-editabilidad`. Si falta, resolver solo el acuerdo afectado antes de cerrar su implementacion. Conectar recurso/persistencia, interfaz del actor, validacion, permisos y renderer segun el stack; reutilizar CMS/panel existentes y no imponer uno nuevo. No inventar campos desde una demo ni exponer layout/estilos para editar contenido. Verificar actor permitido cambia/guarda/recarga y ve el resultado; negativo por otras vias/API, alcance global/local, operaciones de lista y vacios sin hardcode antiguo. Si no se puede probar, registrar pendiente: schema, build o maqueta no demuestran edicion funcional. Conversiones preservan datos editados y necesitan autorizacion para datos vivos, sin migracion implicita.

1. Realizar el cambio más pequeño que resuelve el encargo, reutilizando lo que ya existe en el proyecto o su plataforma antes de añadir abstracciones o dependencias.
2. Conservar validación y manejo de errores existentes; un comentario solo explica el porqué que el código no muestra.

## Dependencias Y Entorno

Antes de añadir una dependencia, comprobar que no existe una capacidad equivalente en el proyecto o plataforma, qué versión y licencia introduce, cómo se instala y cómo se reproduce. Mantenerla dentro del proyecto cuando sea posible; no instalar globalmente ni alterar configuración del sistema sin autorización. Registrar la dependencia, su versión y su verificación en la documentación de entorno adoptada, sin secretos. Una instalación correcta no acredita que el incremento funcione: la prueba del recorrido sigue siendo necesaria. Para preparar el entorno o una prueba aislada, usar `preparar-entorno-proyecto`.

## Verificar Por Riesgo

Elegir la evidencia según el riesgo, no según una cuota:

| Tipo de cambio | Evidencia esperada |
|---|---|
| Literal y de bajo riesgo | Comprobación localizada |
| Lógica nueva o corrección de un fallo | Prueba del comportamiento y regresión pertinente |
| Contrato, formato o persistencia | Comprobación de consumidores y compatibilidad necesaria |
| Dinero, permisos, seguridad o concurrencia | Casos de fallo, límites y recuperación según el riesgo |

Distinguir siempre prueba escrita, ejecutada y superada. Reutilizar las herramientas del proyecto; no imponer un framework universal ni porcentajes de cobertura.

## Revisión Técnica Del Cambio

Cuando el encargo pide revisar un cambio o un área delimitada, hacerlo en solo lectura salvo petición explícita de corregir, en este orden de importancia: correcto, seguro, mantiene la carga prevista, probado, rápido y sin complejidad innecesaria. Revisar consumidores pertinentes, no solo líneas modificadas. Cada hallazgo debe tener un caso concreto, evidencia y ubicación, consecuencia y corrección propuesta; separar problema comprobado, hipótesis pendiente y preferencia de estilo. Un veredicto favorable no autoriza publicar ni sustituye QA visual o aprobación humana.

## Deuda Diferida

Si una simplificación deja un límite conocido, registrar qué se difiere, por qué, en qué condiciones sigue siendo válida y qué hecho o umbral obliga a revisarla, en la fuente vigente del proyecto y, cuando ayude, junto al código. Un atajo documentado no exime de revisión ni permite diferir controles necesarios para el uso autorizado.

## Límites

No redefine estrategia, arquitectura, diseño o stack; no publica ni activa producción salvo autorización expresa. Para componentes WordPress o n8n deriva a sus especializaciones, sin perder sus canales, permisos, rollback o verificación.
