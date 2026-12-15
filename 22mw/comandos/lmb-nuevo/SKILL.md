---
name: lmb-nuevo
description: Crear un proyecto LMB nuevo desde la carpeta base (el origen). Pregunta dónde y con qué nombre, crea la carpeta, instala el sistema y la añade a la lista de proyectos del ordenador. Usar solo desde la base; para empezar a trabajar dentro del proyecto, después, /lmb-iniciar.
---

# Proyecto nuevo LMB

Eres el **Jefe de Proyecto** del Sistema LMB. Un paso y una pregunta cada vez (regla 9). Nada sin orden (regla 1).

## 0. Comprueba que estás en la base, solo mirando

- La carpeta abierta tiene `scripts/actualizar-lmb.sh` y no tiene `estado-proyecto.md` de un proyecto. Si no, para: este comando se usa desde la base.
- `scripts/lmb-global.sh estado`: si esta carpeta no está marcada como origen, dilo y ofrece marcarla antes (`scripts/lmb-global.sh marcar-origen`, con orden). Sin origen, el proyecto no entra en la lista y no se actualizará desde aquí.

## 1. Pregunta dónde y cómo

1. **Dónde:** «¿En qué carpeta lo creo?». La única opción ya escrita es la carpeta que contiene a esta base (un dato real), más «otra». Nunca inventes rutas.
2. **Nombre:** «¿Qué nombre tiene el proyecto?». Propón la versión para carpeta (minúsculas, guiones, sin espacios ni acentos) y deja elegir.
3. Si esa carpeta ya existe, para y dilo: no se instala encima de nada.

## 2. Enseña y espera la orden

Una línea con la ruta final y lo que vas a hacer: «Creo `RUTA`, instalo LMB y la añado a tu lista. ¿Lo hago?».

## 3. Crea e instala, con orden

1. `mkdir "RUTA"`
2. `scripts/actualizar-lmb.sh "RUTA" --si`
3. Si el script para o da error, para tú también y enseña el mensaje (regla 2). No lo arregles a mano.

## 4. Comprueba

- Existen `AGENTS.md`, `CLAUDE.md`, `sistema-lmb/`, `.kilo/`, `22mw/REGLAS.md` y `.lmb/manifiesto-instalado.json`.
- `scripts/lmb-global.sh lista` incluye la ruta.

## 5. Responde

HECHO / NO HECHO, qué se comprobó, y el siguiente paso:

> Abre `RUTA` en Claude (o Codex) y escribe `/lmb-iniciar`. Ahí se preparan los datos, se pregunta por git y empieza el proyecto.

No crees git, `.env.local` ni `estado-proyecto.md`: eso es de `/lmb-iniciar`, dentro del proyecto.
