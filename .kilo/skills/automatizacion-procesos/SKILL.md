---
name: automatizacion-procesos
description: Detectar oportunidades reales y, cuando se validan, definir su arquitectura sin convertir la automatizacion en una fase.
---

# Automatizacion De Procesos

Capacidad transversal con dos modos. El Estratega usa `detectar`; el Arquitecto usa `arquitectura`. No implementa workflows ni presupone n8n.

## Aplicabilidad

Activar solo ante evidencia de un proceso concreto: repeticion, copia manual, doble entrada, paso de informacion entre herramientas, seguimiento o aviso manual, publicacion repetida, generacion recurrente de documentos/contenido, altas/bajas, cambios de estado, tareas posteriores a formulario/compra/reserva o comprobaciones periodicas.

Una posibilidad tecnica sin proceso real no es una señal. Si no hay señal suficiente:

- clasificar internamente `NINGUNA`;
- no preguntar por automatizaciones;
- no crear artefacto ni registrar `no_aplica`;
- continuar el recorrido normal.

Con una señal real, o si el usuario pide explorar opciones, sí propone y guía: explica la oportunidad, ofrece alternativas (capacidad nativa del stack, integración directa, n8n gestionado o autoalojado, custom) con coste, complejidad y riesgo, recomienda una y pregunta si quiere avanzar o que le ayudes a preparar la herramienta. Proponer no es interrogar ni imponer, y no convierte la sugerencia en decisión. Instalar, conectar o modificar el sistema real sigue requiriendo autorización.

## Modo `detectar` - Estratega

### Entradas

- Relato ya aportado por el usuario.
- Seccion operativa de `01-consultoria/auditoria-negocio.md`, si existe.

### Proceso

1. Describir el proceso observado sin proponer tecnologia: disparador, pasos manuales, personas, sistemas y resultado.
2. Separar hechos de inferencias. No completar frecuencia, volumen, tiempo, errores ni herramientas con supuestos.
3. Preguntar solo si una respuesta decide si merece estudiarse. Formular una pregunta contextual cada vez, por ejemplo: «¿Ese paso lo haceis manualmente en cada reserva o ya existe una integracion entre el sistema y Sheets?».
4. No preguntar «¿Que quieres automatizar?» ni ofrecer un catalogo de ideas.
5. Valorar internamente:
   - `NINGUNA`: no hay proceso demostrable;
   - `BAJA`: poca frecuencia/impacto o complejidad mayor que el ahorro; no insistir;
   - `MEDIA`: ahorro, consistencia o reduccion de errores razonables; puede proponerse;
   - `ALTA`: proceso frecuente, manual, repetitivo, propenso a errores, mueve datos o retrasa seguimiento; estudiarlo seriamente.
6. Conservar solo oportunidades `MEDIA` o `ALTA` confirmadas. Una señal ambigua permanece como dato pendiente, no como propuesta.

### Retorno

Presentar pocas oportunidades, priorizadas y ligadas al proceso actual:

```markdown
He detectado [numero] procesos que merece la pena estudiar:

1. [Proceso]
Ahora: [paso manual demostrado].
Mejora posible: [resultado, sin decidir herramienta].
Por que importa: [frecuencia, esfuerzo, error o demora conocidos].
```

Si ninguna supera el umbral: `No se detectan automatizaciones prioritarias.`

## Modo `arquitectura` - Arquitecto

### Gate

Solo entra una oportunidad `MEDIA` o `ALTA` confirmada y propuesta al usuario. Antes de especificarla, comprobar:

- problema, frecuencia/volumen disponible, esfuerzo o riesgo actual y mejora esperada;
- que la automatizacion no cuesta mas complejidad de la que elimina;
- partes que necesitan decision o supervision humana;
- efecto sobre arquitectura, datos, WordPress, integraciones, costes, privacidad y seguridad.

Elegir primero la solucion existente mas simple del sistema responsable: la capacidad nativa o integracion del stack aprobado (WordPress/WooCommerce solo si ese componente existe), luego una API directa sencilla y solo despues un orquestador como n8n. No priorizar WordPress si el proyecto no lo usa. No introducir IA si una regla, expresion, mapping o funcion determinista resuelve el caso.

### Autoridad De Datos

Respetar CPTs, CCTs, campos, taxonomias, relaciones, usuarios, WooCommerce y sistemas externos ya definidos. Una automatizacion consume o actualiza esas fuentes; no crea una Sheet, tabla o base paralela como fuente principal por comodidad. Cualquier excepcion exige motivo, ownership, sincronizacion y recuperacion.

### Artefacto Condicional

Crear `03-arquitectura/automatizaciones.md` solo cuando exista al menos una oportunidad relevante que merezca propuesta arquitectonica. No crearlo vacio ni para registrar ausencias.

```markdown
# Automatizaciones - [Proyecto]

## Automatizacion: [nombre]

### Problema y valor
- Proceso actual: [...]
- Frecuencia/volumen: [dato o no confirmado]
- Esfuerzo/riesgo actual: [...]
- Mejora esperada: [...]

### Trigger
[evento, horario o cambio de estado]

### Entrada y fuente de verdad
| Dato | Origen | Identificador | Obligatorio |
|---|---|---|---|

### Flujo
1. [...]

### Sistemas y responsabilidades
| Sistema | Responsabilidad | Canal/API verificada o pendiente |
|---|---|---|

### Salida
[resultado observable]

### Intervencion humana
[aprobacion, excepciones y acciones que siguen siendo humanas]

### Errores, duplicados y recuperacion
[reintentos, timeout, fallos parciales, idempotencia, clave de deduplicacion y rollback segun riesgo]

### Seguridad y privacidad
[datos, minimizacion, permisos, retencion y credencial configurada externamente]

### Costes y dependencias
[VPS, ejecuciones, APIs, IA, almacenamiento o no confirmados]

### Pruebas previstas
[happy path, incompletos, duplicados, API/timeout/credencial/servicio caido, reejecucion y casos de riesgo aplicables]

### Complejidad
baja | media | alta

### Prioridad
alta | media | baja

### Estado
propuesta | validada | implementada | descartada
```

La especificacion es proporcional: no convertir un flujo simple en una plataforma empresarial. Facturacion, cobros, usuarios, roles, pedidos, publicaciones, emails, borrados y otros efectos sensibles requieren idempotencia explicita y, cuando el riesgo lo aconseje, aprobacion humana.

## Validacion Y Transicion

El usuario valida la propuesta antes de incorporarla como necesidad del stack. Validar arquitectura no autoriza modificar WordPress, n8n ni servicios externos. Una automatizacion nueva que aparece despues de decisiones aprobadas entra por `cambio-alcance` si afecta datos, stack, costes, seguridad o varias capas.
