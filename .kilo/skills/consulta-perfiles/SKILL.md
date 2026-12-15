---
name: consulta-perfiles
description: Consultar fichas de perfiles del proyecto para explorar reacciones, separando siempre simulación de investigación real.
---

# Consulta de perfiles

Explora reacciones sobre una propuesta, oferta o material usando las fichas versionadas del proyecto. Es una herramienta de criterio, no una investigación de mercado: sus resultados son simulación y no se presentan como evidencia de compra, entrevista o venta.

Los perfiles, su selección y sus versiones se gestionan según `sistema-lmb/contratos/datos-proyecto.md`. La oferta/objetivo y su versión proceden del proyecto, no se inventan aquí.

Para operacion, repregunta e historial aplicar `sistema-lmb/contratos/consultas-perfiles.md` y el helper local `sistema-lmb/operaciones/consultas-perfiles.mjs`. Preparar/verificar referencias no llama modelos ni produce una respuesta. Guardar solo preguntas/respuestas realmente recibidas, bajo fuente privada con version/huellas, nunca otra ficha o memoria breve duplicada.

## Selección

- Elegir todos, un grupo declarado en las fichas o un perfil concreto. Los archivados quedan fuera por defecto.
- Materializar qué fichas y versiones se consultan (IDs/versiones), para que la consulta sea reproducible.
- Si una selección devuelve vacío o no hay fichas, declararlo; no rellenar con perfiles inventados.

## Modalidad y aislamiento

- Respuestas iniciales generadas por separado para cada perfil, sin acceso entre ellas ni al board compartido, y sin estrategia o costes internos que un comprador no conocería.
- La síntesis se hace después, por separado de las respuestas; no se funde una opinión mayoritaria en la ficha.
- Sin aislamiento comprobado entre respuestas, usar modalidad reducida y declararlo; no afirmar un modo aislado por crear tareas distintas.
- Task separado permite separacion de contexto declarada, no sandbox o garantia de inaccesibilidad a otros archivos. Si falta capacidad/cuota, no fingir Task, cambiar modelo o abrir reintentos indefinidos; usar principal conjunto declarado o dejar pendiente lo que no pueda cubrirse.
- Ver imágenes o capacidades del medio solo si están realmente disponibles; no simularlas.

## Repregunta e historial

- Una repregunta referencia la consulta, la respuesta y la ficha/versión originales; no sustituye silenciosamente por la ficha nueva.
- Conservar historial y permitir reanudar. Una respuesta no actualiza la ficha sin revisión explícita del usuario.

## Límites

- Simulación no es investigación, entrevista, venta ni predicción de conversión.
- No se generan testimonios, cifras ni resultados reales a partir de una mayoría simulada.
- No se contacta a personas ni se expone material sin autorización.

## Retorno

Devuelve selección y versiones consultadas, respuestas identificadas, síntesis separada, hipótesis para prueba real, modalidad y aislamiento declarados, historial y limitaciones.
