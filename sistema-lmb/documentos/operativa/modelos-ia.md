# Modelos de IA y esfuerzo

Guía para elegir el **tipo de modelo o esfuerzo** según la tarea. No es una norma que se consulte en cada mensaje: se usa al planificar un bloque grande, al quedarse bloqueado, al cambiar de fase o cuando el usuario pregunta. Consultarla siempre entorpece; ignorarla en trabajos grandes sale caro.

## Principio

El modelo es una herramienta. Se elige por **dificultad, ambigüedad, riesgo y tamaño de contexto**, no por prestigio. Un modelo potente en una tarea mecánica cuesta más y no mejora el resultado; uno ligero en un problema abierto suele producir vueltas.

## Niveles de esfuerzo

| Nivel | Cuándo | Ejemplos |
|---|---|---|
| **E0 Rutina** | Resultado inequívoco y bajo riesgo | Erratas, formato, renombrar, buscar, consultas simples, ajustes literales |
| **E1 Normal** | Implementación clara con verificación | Incremento acotado, copy, refactor con tests, ajustes de UI |
| **E2 Complejo** | Muchas dependencias, incertidumbre o riesgo | Arquitectura, plan multibloque, consistencia entre muchos archivos, seguridad, concurrencia, dinero, datos |
| **E3 Visión** | Hay que mirar imágenes o render | Revisión de UI, capturas, referencias visuales, maquetas |
| **E4 Contexto largo** | Mucho material que mantener coherente | Repos grandes, transcripciones, auditorías amplias, migraciones |

Un mismo trabajo puede cambiar de nivel entre bloques: planificar es E2, ejecutar un bloque claro es E1 y corregir una errata es E0. **No se elige un modelo para todo el proyecto de una vez.**

## Señales para subir de nivel

- Dos intentos fallidos sobre el mismo problema.
- Requisitos contradictorios o incompletos que obligan a decidir.
- Cambio que atraviesa varios archivos, capas o consumidores.
- Seguridad, permisos, dinero, datos vivos o concurrencia.
- Plan con muchas dependencias o necesidad de sostener mucho contexto.
- Resultado correcto pero superficial, genérico o incoherente.

## Señales para bajar de nivel

- Trabajo mecánico y verificable.
- Formato, extracción, renombrado, búsqueda.
- Tests triviales o ajustes literales.
- Bloques ya decididos donde solo falta aplicar.

## Cambiar de modelo

1. Decidir al **inicio de un plan** y en **fronteras de bloque**, no en cada mensaje.
2. No cambiar a mitad de bloque salvo bloqueo real (dos fallos), cambio material de alcance o necesidad de visión/contexto que el modelo actual no cubre.
3. Al cambiar, dejar un **relevo breve**: objetivo, decisiones tomadas, archivos tocados, siguiente paso y dudas abiertas. Sin él, el nuevo modelo repite trabajo.
4. Mantener el mismo modelo dentro de un bloque coherente evita perder contexto y criterio.
5. El cambio de modelo no cambia el alcance, los permisos ni las decisiones: es una herramienta, no una autorización.

## En planes y listas de tareas

Cuando se proponga un plan o una lista larga de tareas, incluir **una línea por bloque o grupo de tareas**, no por cada microtarea:

> Bloque: [qué se hace] · Esfuerzo: E1/E2/E3/E4 · Modelo: [disponible o tipo] · Motivo: [una frase]

Ejemplo:

- Bloque: decidir arquitectura y canales · Esfuerzo E2 · Modelo de razonamiento · Motivo: muchas dependencias.
- Bloque: implementar la web acotada · Esfuerzo E1 · Modelo de trabajo · Motivo: alcance claro con tests.
- Bloque: revisar capturas y fidelidad · Esfuerzo E3 · Modelo con visión · Motivo: hay que mirar el render.
- Bloque: corregir textos y formato · Esfuerzo E0 · Modelo ligero · Motivo: mecánico y verificable.

Si el plan es corto o puramente mecánico, basta una indicación general. Si no consta qué modelos hay, indicar el **tipo de esfuerzo** sin inventar nombres.

## Qué hay disponible

El sistema **no inventa** disponibilidad. Para recomendar con fundamento:

- Consultar el **inventario local** declarado por el usuario (proveedor, plan, modelos, fortalezas, límites y fecha de comprobación).
- O el selector de modelos de Kilo.
- Si no consta, preguntar o recomendar por **tipo de esfuerzo** sin nombrar un modelo concreto.

Nunca se guardan claves, tokens ni credenciales en este documento ni en el proyecto. El inventario describe disponibilidad, no acceso.

## Plantilla de inventario local

Guardar en un archivo privado del usuario o del proyecto, nunca en la entrega pública. Ejemplo de columnas:

| Proveedor | Plan | Modelos | Fortaleza | Límite o coste | Verificado |
|---|---|---|---|---|---|
| (proveedor) | (plan) | (nombres) | (razonamiento, código, visión, contexto) | (cuota, coste, privacidad) | (fecha) |

Los nombres de modelos cambian y las capacidades declaradas por el proveedor no siempre coinciden con el uso real. Revalidar antes de decisiones importantes y no presentar una recomendación como garantía.

## Privacidad y coste

- Enviar material a un proveedor externo requiere autorización cuando hay datos personales, de clientes o sensibles.
- Un plan gratuito o limitado puede tener cuotas, retención o uso de datos distintos; comprobarlo antes.
- No cambiar de proveedor o modelo por defecto sin decisión del usuario.

## Relación con el resto del sistema

- Es soporte transversal, no una fase ni una puerta de entrada.
- La recomendación es consultiva: el usuario elige el modelo.
- En el panel podrá mostrarse como vista informativa; no bloquea tareas ni exige comprobación por mensaje.
