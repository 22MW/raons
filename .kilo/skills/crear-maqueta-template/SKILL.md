---
name: crear-maqueta-template
description: Crear o corregir las maquetas solicitadas desde wireframe, contenido y framework vigentes.
---

# Crear Maqueta Template

Maqueta web (HTML). En un medio nativo no se convoca por defecto; una demo HTML no prueba comportamiento de una app. La experiencia y los estados nativos se validan en su renderer (`implementar-incremento`).

## Aplicación

En rutas portables requiere framework, dirección y contrato suficientemente definidos. Para una corrección acotada, usa la fuente activa existente y no reconstruye el recorrido visual completo.

## Contrato de lectura selectiva

Identificar el template solicitado. Si ya está identificado por el usuario o los artefactos, no volver a preguntarlo. No leer carpetas ni documentos completos por defecto; localizar y leer solo:

- la sección exacta de `03-arquitectura/wireframes.md` para el template;
- la fila asociada de `02-estrategia/planificacion-urls.csv`;
- las secciones aplicables de dirección de arte y `DESIGN.md`;
- `06-framework/framework.css` y `framework-ui.md` para los componentes necesarios;
- los campos y relaciones concretos de arquitectura que aparezcan en el template;
- el contenido asociado concreto en `04-contenidos/`, si existe;
- las decisiones aplicables de análisis visual o exploración, si existen.

No preguntar por datos que ya estén presentes. No forzar al Redactor: usar el contenido existente; si falta, usar texto contextual marcado como `[pendiente]`, nunca Lorem ipsum ni claims inventados.

## Objetivo

Crear o corregir `07-maquetacion/[template].html` y su documentación cuando esté activa. La maqueta respeta wireframe y contrato; una petición puede incluir varios templates.

En sistema nuevo, empezar por UN template representativo junto a framework/demo. Preparar contexto derivado y cargar el generador original completo segun `preparar-contexto-visual`/frontera operativa (Taste principal para superficies compatibles; Impeccable new-work/operate para producto/lectura). Si ya se cargo en esta misma tarea y permanece en contexto, reutilizarlo. Para polish, cargar `reference/polish.md` de Impeccable en lugar de reiniciar direccion.

No ejecutar el resto de templates antes del checkpoint visual temprano. En ampliaciones de un sistema ya validado reutilizar componentes y decisiones, no imponer variacion artificial ni otro torneo de conceptos.

## Construcción

- Usar HTML semántico: `header`, `main`, `section`, `article`, `aside` y `footer` cuando correspondan.
- Preferir clases del framework. Una decisión local puede vivir en la autoridad de estilos apropiada si no merece convertirse en componente; evitar inline salvo necesidad técnica demostrada.
- Si falta una pieza reutilizable, integrarla en el framework y documentar la evolución. Si es exclusiva del template, documentarla como decisión local justificada; no resolverla con utilidades acumuladas.
- Usar componentes BEM, variantes y patterns antes que utilidades. Una estructura que mezcla layout, espaciado y apariencia o se repite debe tener una clase propia en el sistema.
- Respetar la composición, jerarquía, densidad, asimetría, materialidad y elementos diferenciales definidos por el wireframe y la dirección de arte. Evitar el patrón genérico de hero, grid y CTA cuando contradiga esos inputs.
- Mantener responsive con las reglas del framework y `clamp()` cuando convenga. Añadir breakpoint local solo para un cambio estructural específico que no deba ser token global.
- Si el template incluye navegación hamburguesa, incluir antes de `</body>` el JavaScript mínimo funcional para alternar el menú, cerrar con enlaces y Escape, y actualizar los estados accesibles. Si no existe ese componente, no añadir script.
- El `<title>` es solo referencia visual; SEO técnico y datos dinámicos no se implementan en esta maqueta.

## Contenido

Si la composicion introduce componentes nuevos o desglosa un cuerpo unico, contrastarlos con `Editabilidad del contenido` aunque ya exista contrato y activar la deteccion continua de `definir-editabilidad`: proponer datos por componente, conservando cuerpo nativo donde encaje y separando decoracion/layout. La seleccion de una seccion completa mantiene su intencion editable; consultar solo operaciones o cambios no acordados. Revisar la fuente arquitectonica y consumidores afectados, no dar por resuelto el modelo porque la pagina ya tenga un content.

Consumir `Editabilidad del contenido` de arquitectura segun `definir-editabilidad`: referenciar IDs y origen por bloque en la documentacion, sin duplicar campos/permisos. Si no se ha decidido que podra mantener el cliente, activar la propuesta breve antes de cerrar esa parte. El HTML puede representar valores estaticos trazados, pero no acredita edicion funcional ni implementa PHP/logica de negocio. Probar en render contenido largo, vacios, medios ausentes y cantidades admitidas por el contrato, conservando el diseno; no asumir que la cantidad del ejemplo es fija o que una lista puede crecer sin limite.

Usar contenido validado del template o contenido asociado existente. Cuando falte, usar `[pendiente: descripción concreta]`. Señalar en el `.md` la fuente del contenido y los pendientes. No inventar precios, beneficios, mensajes de marca ni datos dinámicos.

## Documentación del template

El archivo `07-maquetacion/[template].md` incluye:

- objetivo y referencia exacta al wireframe y fila de URL;
- modo funcional inferido: PERSUADE, OPERATE, READ o EXPERIENCE, con evidencia del objetivo;
- intencion de superficie: trabajo del visitante, primer viewport/foco, secuencia y relaciones de escala, recurso firma e interaccion si aplica; referencias a tesis y mundo visual de DESIGN sin duplicar sus tokens;
- componentes y patterns del framework usados;
- contenido representado y su origen;
- decisiones visuales aplicadas y desviaciones justificadas;
- pendientes y supuestos;
- evolución sistémica: mejoras integradas (detección, archivos y cambio) y decisiones locales (decisión y razón);
- motion: efectos, fallback y límites, o `No aplica`.

## Motion

Los estados y feedback funcional basico siguen el framework sin exigir un motion system separado. Para motion significativo aplicar solo efectos de `crear-motion-system` derivados de Motion Intent validado. Las clases son aditivas y el contenido visible sin JavaScript. Respetar reduced motion, interrupcion y navegacion; no heredar animaciones del baseline upstream.

## QA

Antes de presentar, verificar:

- el HTML respeta el wireframe y cualquier desviación está documentada;
- las clases reutilizables existen en el framework; las locales estan justificadas en su autoridad de estilos; no hay PHP ni logica dinamica de negocio en la maqueta;
- no hay nodos con utilidades acumuladas que oculten un componente o pattern;
- jerarquía, CTAs, contraste, foco, semántica, responsive y contenido pendiente son correctos;
- la maqueta refleja la personalidad, materialidad, intensificadores y composición indicados, sin caer en convenciones genéricas no justificadas;
- las mejoras reutilizables vuelven al framework y las locales quedan justificadas en la documentación.

Renderizar y ejecutar `auditar-ui`. Taste mantiene su preflight original completo cuando genero la pieza; Impeccable aporta detector/QA, no reemplaza ese preflight. Sobre la primera pieza o cambio material, ejecutar `revisar-fidelidad-visual` en contexto nuevo y `revisar-motion` si hay motion significativo. Guardar evidencia/version junto al documento del template; un screenshot viejo no valida el render modificado.

## Entrega

Presentar fuentes, contenido pendiente, evolucion y QA. En el primer sistema, mostrar demo y primer template tras QA/ajustes y obtener validacion visual humana antes de ampliar. Las iteraciones "mas editorial", "menos cards" o "otro hero" se resuelven aqui, actualizando las fuentes normativas cuando realmente cambien; no fuerzan exploracion divergente. Tras validar, completar el resto autorizado sin aprobaciones repetidas por cada archivo.
