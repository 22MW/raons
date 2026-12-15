---
name: preparar-contexto-visual
description: Derivar un brief visual por template desde fuentes LMB y seleccionar conocimiento upstream sin otra entrevista ni fuente de verdad.
---

# Preparar contexto visual

Es preparacion dentro del trabajo del Creativo/Desarrollador, no fase, delegacion ni aprobacion nueva. Para un microajuste no se reconstruye el brief.

## Fuentes y vigencia

Leer `sistema-lmb/documentos/operativa/diseno-upstream.md`. Localizar objetivo/audiencia en auditoria, fila de URLs, seccion del wireframe, contenido real, identidad y direccion. Leer `05-diseno/DESIGN.md` con su narrativa normativa y valores aplicables, no solo un `contract` opcional. Reutilizar ruta, stack, autoridad de estilos y componentes existentes. Referencias/exploracion solo si aportan decisiones aprobadas.

La ruta normal requiere contrato validado. En una correccion acotada sin artefactos, usar evidencia del sistema vigente y marcar limites; no inventar aprobaciones ni una identidad nueva. Si fuentes superiores se contradicen, bloquear solo la decision dependiente y devolverla a su responsable.

En exploracion autorizada para resolver direccion puede usarse un contrato borrador o restricciones confirmadas, etiquetando los ejes abiertos. Ese brief habilita prototipos aislados, no produccion ni una validacion ficticia.

## Brief derivado

Armarlo en el encargo, con referencias de archivo/seccion/fila. Persistir en `05-diseno/contexto-visual/[template].md` solo cuando sirva para continuidad. Encabezado obligatorio al persistir: `DERIVADO / regenerable / no editar como fuente primaria`, fecha, `contract_version`, fuentes y estado de sus decisiones. Comprobar de nuevo las fuentes al reutilizar: un cambio de contenido, wireframe o contrato exige regenerar lo afectado. No crear PRODUCT.md ni otro DESIGN.md.

El brief es comun a cualquier superficie o pieza. Los campos de URL, page kind, wireframe, viewport y los tres diales de Taste se rellenan solo cuando el consumidor es web; en un medio nativo o sin generador web se indican medio, superficie/escena, estados, dispositivo y evidencia esperada, y no se selecciona un generador web incompatible.

```markdown
# Brief visual derivado: [template o pieza]
- Fuente de producto/audiencia y objetivo:
- Medio y superficie/escena (URL, tipo de pagina y wireframe solo en web):
- Modo funcional y evidencia: PERSUADE | OPERATE | READ | EXPERIENCE
- Accion o comprension que define exito:
- Lectura visual (Design Read): [una frase desde la direccion aprobada]
- Tesis, personalidad/vibe words y mundo visual:
- Primer viewport: [foco, jerarquia, relaciones de escala, accion]
- Secuencia, familias compositivas y ritmo:
- Recurso firma: [cuando existe; no inventar una cuota]
- Densidad y grado de variacion justificados:
- DESIGN_VARIANCE: [1-10 + fuente/razon]
- MOTION_INTENSITY: [1-10 + fuente/razon]
- VISUAL_DENSITY: [1-10 + fuente/razon]
- Motion/interaccion: [ninguno, feedback basico o efectos aprobados]
- Contenido, estados/rangos reales y pendientes:
- Activos, referencias, disponibilidad/licencia y tratamiento de imagen:
- Restricciones: marca, contenido, stack, a11y, rendimiento y temas aprobados
- Defaults rechazados: [solo los justificados por este proyecto]
- Libertad de ejecucion y decisiones todavia abiertas:
- Autoridad de estilos, objetivo local/staging y alcance autorizado:
- Generador principal y originales a leer; QA y evidencia prevista:
```

No llenar todo para un ajuste pequeno: omitir campos irrelevantes, nunca los limites materiales. Un dial inferido es parametro de ejecucion trazable, no una nueva decision superior. No heredar el baseline Taste 8/6/4: traducir expresividad/densidad del contrato. Sin motion significativo aprobado, MOTION_INTENSITY 1-3, sin entradas automaticas. No asignar 4+ y luego fingir que se implemento.

## Modo por superficie

| Modo | Exito del visitante | Consecuencia |
|---|---|---|
| PERSUADE | Decide y actua con evidencia | Jerarquia de argumento, confianza, prueba y accion |
| OPERATE | Completa una tarea | Estados, eficiencia, controles previsibles, densidad util |
| READ | Comprende | Medida de lectura, navegacion, ritmo y estructura editorial |
| EXPERIENCE | Explora el trabajo/obra | El material lidera; la interfaz facilita explorarlo |

Derivar de URL, objetivo, wireframe y contenido, no del sector ni del estilo. Una marca puede tener los cuatro modos. Registrar el modo en la documentacion existente del template/piloto; no modificar el CSV solo para anadir una taxonomia. Si hay mezcla, nombrar modo dominante y excepcion local. Preguntar solo si la incertidumbre cambia materialmente la solucion.

## Seleccion y retorno

Elegir un generador principal con el mapa operativo: Taste para superficies compatibles; Impeccable new-work/operate para producto o lectura; Impeccable polish para refinamiento. Motion de Emil y exploracion se activan por problema, no por calendario. El responsable lee los originales indicados completos, no este brief en su lugar.

Retornar brief, fuentes, excepciones justificadas, faltantes que importan y primera pieza a construir. Las nuevas decisiones se registran primero en fuentes LMB, nunca en el derivado. No se exige validacion del derivado si no introduce decisiones.
