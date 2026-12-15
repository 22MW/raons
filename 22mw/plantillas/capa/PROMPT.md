# Cómo organizar tu carpeta

> **Vigente · FECHA · Nuevo.** Lo crea `/lmb-iniciar` al conectarte con el equipo. Puedes pegar este texto a Claude o a Codex cuando quieras ordenar tu carpeta.

Esta es tu carpeta, `capas/NOMBRE/`, en tu rama `equipo/NOMBRE` del repositorio de LMB. Solo tú la cambias y solo se sube a tu rama, nunca a `main`. El resto del sistema lo manda `main`: lo que cambies fuera de esta carpeta se pierde al recibir novedades con `/lmb-update` (P18).

## Qué va aquí

- [CAPA.md](CAPA.md): tus reglas, encima de las de 22MW. Una regla por línea, con la fecha.
- Tus notas y prompts que quieras guardar, en archivos `.md` cortos con nombre claro.
- **Opcional:** tu propia `guia.html`, una guía de cómo trabajas tú, si te sirve. Pídela a Claude o a Codex con este archivo y tu `CAPA.md` delante.

## Qué no va aquí

- **Claves, tokens y contraseñas, nunca.** Esta carpeta se sube a GitHub. Tus claves van en `.env.local`, en la raíz de tu carpeta de LMB: ese archivo no se sube nunca. La plantilla es `.env.example`.
- Datos de clientes o de proyectos: cada proyecto tiene su carpeta.
- Copias de archivos del sistema para cambiarlos: lo que quieras cambiar del sistema, pídeselo a Misha.

## Prompt para ordenarla

> Lee `capas/NOMBRE/CAPA.md` y `capas/NOMBRE/PROMPT.md`. Ayúdame a ordenar mi carpeta: dime qué hay, qué sobra y qué falta, y propón cambios sin hacerlos. Nada de claves en la carpeta: van en `.env.local`. Un paso y una pregunta cada vez.
