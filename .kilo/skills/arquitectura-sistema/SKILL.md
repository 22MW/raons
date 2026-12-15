---
name: arquitectura-sistema
description: Convertir requisitos y descubrimiento validados en flujos, estados, entidades, interfaces y decisiones tecnológicas por componente, con alternativas, riesgos y comprobación de la incertidumbre decisiva, sin imponer WordPress, web o un framework.
---

# Arquitectura De Sistema

## Responsabilidad

Skill del Arquitecto para la estructura de cualquier producto: aplicación nativa, juego, CLI, servicio, web o combinación. Aplica el orden de la fuente común `sistema-lmb/metodo/recorrido-proyecto.md`: resultado y restricciones → flujos, estados y entidades conceptuales → tecnología por componente → representación física e implementación. No sustituye el descubrimiento del Estratega ni decide la experiencia de uso.

## Entrada

- Descubrimiento validado o alcance acordado (finalidad, destinatario, recorrido esencial, resultado, restricciones).
- Fuentes y convenciones heredadas pertinentes, sin recrear decisiones aprobadas.
- Requisitos que condicionan arquitectura: datos, acceso, concurrencia, privacidad, permisos, integraciones, operación.

## Exploración Previa Y Decisión Formal

La exploración tecnológica temprana puede aportar opciones, comparaciones y pruebas. Esta skill las consume, actualiza la información y decide solo cuando los requisitos, restricciones y compatibilidad estén suficientemente resueltos. Una tecnología explorada, mencionada o probada no es stack aprobado; una prueba aislada no crea arquitectura permanente. Si falta una comprobación decisiva, se propone y se registra la incertidumbre, no se rellena con una preferencia.

## Qué Resolver

### Canales Y Componentes

Consumir el plan de canales adoptado o `02-estrategia/canales.md` segun `sistema-lmb/contratos/proyecto-vivo.md`. El Estratega decide su funcion y orden estrategico; el Arquitecto comprueba las incertidumbres tecnicas que cambian esa decision y registra requisitos, dependencias y alternativas en su fuente, referenciando los IDs de canal. No crear un segundo plan editable ni elegir canales solo por el stack disponible.

Distinguir canal de despliegue: una tienda integrada puede ser parte de la web, y una red o newsletter es una cuenta, no una aplicacion a construir. Justificar unidad propia solo si tiene responsabilidad real. No crear carpetas vacias; conservar rutas internas existentes y tratar externos solo por ruta autorizada, sin junctions. Una prioridad estrategica no autoriza instalacion, conexion o publicacion.

### Resolucion Del Producto

Si hay contenido que mantener, usar `definir-editabilidad` junto a las primeras superficies/wireframes: acordar actor, paginas/secciones/campos, operaciones y limites antes de cerrar datos y tecnologia. Fuente unica: seccion `Editabilidad del contenido` de la arquitectura vigente; concretar recurso, persistencia, interfaz editorial, permisos y consumidores al traducir al stack, sin imponer CMS/panel ni WordPress. No crear dos schemas ni interpretar una superficie unica como contenido necesariamente fijo.

1. Flujos y estados de principio a fin: actores, acciones, transiciones, errores y recuperación.
2. Componentes y responsabilidades: qué parte es cliente, servidor, local, tercero o infraestructura; límites de confianza.
3. Datos conceptuales: identidad, tipos, relaciones, cardinalidades, invariantes, acceso y fuente de cada dato, sin asumir SQL, CPT/CCT o un servicio concreto.
4. Interfaces entre componentes: entradas, salidas, contratos y fallos.
5. Decisiones tecnológicas por componente, con alternativas, versiones, licencias, coste, mantenimiento y el motivo de cada elección.
6. Restricciones no funcionales y la comprobación temprana del recorrido más incierto.

## Salida Y Registro

Producir solo los artefactos que el proyecto necesite, en sus carpetas vigentes (`03-arquitectura/` u otra fuente ya adoptada). No crear tres documentos por rutina ni entidades especulativas. Registrar decisión, alternativas descartadas con motivo, fuentes/versiones e incertidumbre; marcar lo pendiente de validación.

Cuando el componente sea web o WordPress, derivar a las especializaciones existentes (`wireframes`, `arquitectura-datos`, `stack-proyecto`, `seo-tecnico` y `sistema-lmb/especializaciones/wordpress/datos-vistas.md`), que conservan CPT/CCT, meta, vistas, acceso y APIs. No traducir todo producto a URLs o plugins.

## Límites

No implementa, no decide identidad/arte, no fija stack por preferencia o por existir una skill, y no presenta una decisión dependiente como validada. La ausencia de especialización LMB obliga a investigar fuentes oficiales y registrar incertidumbre, no a inventar compatibilidad.
