# Prompts preparados

> **Vigente · 2026-12-09 · Nuevo, no sustituye a nada.** Los lee `scripts/lmb-guia.py` y los pinta en la sección «Prompts preparados» de la guía.
> Para añadir uno: un `## Título`, una línea `Para qué: ...` y el prompt en un bloque de código (tres comillas inversas). Después, `python3 scripts/lmb-guia.py`.

## Empezar el día o retomar un proyecto

Para qué: abrir una sesión y saber dónde estáis y qué toca, sin cambiar nada.

```
Empezamos sesión. Usa /22lmb-sesion-iniciar y dime en pocas líneas: dónde estamos, qué decisiones quedan pendientes y cuál es el siguiente paso seguro. No cambies nada hasta que te diga.
```

## Cerrar el día

Para qué: dejar el estado y las decisiones al día y salir con un prompt para mañana.

```
Cerramos por hoy. Usa /22lmb-sesion-cerrar. Primero enséñame qué archivos tocarías y qué decisiones quedan por confirmar; aplica solo cuando te diga «hazlo». Al final dame el prompt para la próxima conversación.
```

## Empezar un proyecto nuevo

Para qué: preparar la carpeta y arrancar la conversación para entender el proyecto.

```
Quiero empezar un proyecto nuevo en esta carpeta. Usa /22lmb-inicio: comprueba qué hay, dime qué falta y pregúntame los pasos de uno en uno. Luego conversa conmigo para entender qué quiero hacer, antes de proponer nada.
```

## Apuntar mejoras del sistema mientras trabajo

Para qué: ir guardando ideas para mejorar LMB sin interrumpir la tarea, y repasarlas en el update de la noche.

```
Mientras trabajamos, cada vez que te diga «mejora:» apunta la nota en temp/mejoras-lmb.md con la fecha y sigue con lo que hacíamos. Antes de proponer una regla nueva, compárala con 22mw/REGLAS.md, AGENTS.md y CLAUDE.md: si ya existe algo parecido, propón ampliarlo o fusionarlo en vez de añadir otra. No cambies nada de 22mw/ desde este proyecto: solo apunta.
```

## Actualizar un proyecto a la última versión de LMB

Para qué: traer al proyecto abierto lo nuevo del sistema, con copia de seguridad y viendo antes qué cambia.

```
Actualiza este proyecto a la última versión de LMB con /22lmb-actualizar-proyectos. Pregúntame dónde está lmb si no lo sabes, enséñame qué cambia y para si hay conflictos. No apliques nada hasta que te diga «hazlo».
```

## Encargar una tarea a otra sesión

Para qué: convertir lo que cuentas, aunque sea desordenado, en un prompt completo para pegar en una sesión nueva.

```
Quiero encargar una tarea a otra sesión. Usa /22lmb-prompt. Te la cuento a mi manera en varios mensajes; resume lo que entiendes después de cada uno y no generes nada hasta que diga «genera».
```

## Revisar una web existente antes de tocarla

Para qué: saber cómo está una web que ya existe, solo mirando, antes de decidir qué hacer.

```
Esta web ya existe y todavía no hemos tocado nada. Usa auditar-web-existente: dime cómo está, qué riesgos ves y qué conviene hacer primero. Solo lectura: no cambies archivos ni la web, y dime qué has mirado y qué no.
```

## Traer una skill de fuera

Para qué: revisar una skill descargada o copiada de otro sitio antes de instalarla.

```
Tengo una skill que no es de LMB, en esta carpeta: RUTA. Usa /22lmb-skill-nueva: léela entera, dime qué hace, si es segura y si repite algo que ya tenemos, y propón dónde ponerla. No instales nada hasta que te diga «hazlo».
```
