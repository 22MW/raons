---
name: priorizar-proyecto
description: Elegir el siguiente frente y accion segura desde resultados, evidencia, dependencias, capacidad y coste de demora, sin ampliar alcance ni convertir ideas en compromisos.
---

# Priorizar Proyecto

## Responsabilidad

Skill del Jefe para decidir que toca ahora en construccion u operacion. Aplicar `sistema-lmb/metodo/recorrido-proyecto.md` y `sistema-lmb/contratos/proyecto-vivo.md`; no reiniciar descubrimiento ni imponer un tablero, una reunion o una matriz de puntuacion.

## Entrada

Leer estado y fuentes pertinentes: resultado/alcance y acuerdo vigentes, canales, decisiones, evidencia, dependencias y recursos conocidos. Referenciar perfiles, marca, oferta y contratos, no recrearlos. Si hay prioridades adoptadas, revisar solo el delta. Un ajuste directo autorizado no necesita esta skill.

## Decision

1. Identificar que resultado se intenta comprobar y que lo bloquea ahora. Una decision o evidencia faltante puede ser el siguiente trabajo: no construir sobre una aprobacion inexistente.
2. Comparar los candidatos materiales por valor para ese resultado, evidencia, dependencias, esfuerzo/capacidad disponible, coste de demora y riesgo. No inventar puntuaciones, plazos, presupuesto o ROI; si el dato cambia la decision, preguntar o proponer la comprobacion minima.
3. Ofrecer normalmente 2-3 opciones reales, con ventajas, inconvenientes y coste/riesgo; recomendar un frente principal y una accion ejecutable. No elegir web primero por defecto: podria tocar una app, una cuenta, una prueba manual o resolver una duda. Trabajo paralelo solo si es independiente y existe capacidad.
4. Concretar responsable, inputs, alcance autorizado, entorno y criterio de salida. En planes largos indicar esfuerzo/modelo por bloque segun la guia de modelos, sin elegir proveedor ni cambiarlo por cuenta propia.
5. Respetar decisiones vigentes. Si una repriorizacion desplaza o cambia alcance acordado, aplicar `cambio-alcance` solo cuando el cambio sea estructural; presentar para decision lo material no autorizado. No reconfirmar permisos ya dados para el mismo alcance.

## Registro

Antes de elegir ruta, consultar la adopcion opcional descrita en `sistema-lmb/contratos/seguimiento-proyecto.md`. Las tareas del panel se proyectan de la misma fuente de prioridades, no se copian a otra lista. Metadata de rutas y estados declarados no son aprobacion, evidencia o permiso adicionales.

Fuente adoptada o `estado/PRIORIDADES.md`, creada solo cuando existe una decision util. Registrar version, fuentes y estado de acuerdo; tabla con ID estable, canal/tarea por referencia, estado (`previsto`, `activo`, `diferido` o `completado`), motivo, dependencia, responsable y criterio de salida/revision. `completado` cierra la tarea, no el proyecto vivo.

Los diferidos conservan motivo y disparador de revision, sin crear una tarea por ocurrencia. Separar una idea exploratoria de una peticion y de un cambio acordado. No activar todos los canales ni prometer recordatorios o vigilancia sin mecanismo comprobado.

En checkpoint relevante, `revision-estado` resume y referencia la prioridad vigente desde `estado-proyecto.md`; no mantiene otra lista editable. Una repriorizacion material conserva motivo e historial en la fuente existente, sin regenerar artefactos congelados ni migrar proyectos automaticamente.

## Limites Y Retorno

La prioridad no autoriza implementacion, cambios de precios, compras, cuentas, instalaciones, conexiones ni publicacion. No sustituye criterio estrategico, creativo o tecnico pendiente: delegar solo la incertidumbre real, con fuentes y retorno acotados.

Devolver siguiente frente y accion segura, motivo, fuentes, responsable, dependencias, diferidos pertinentes, verificacion y decision pendiente si existe. Una recomendacion no es una aprobacion ni una fecha prometida.
