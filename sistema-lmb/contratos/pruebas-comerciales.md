# Investigacion Y Medicion De Pruebas

Complementa `sistema-lmb/contratos/operacion-proyecto.md` y el recorrido comun. No instala plataformas de marketing, contacta personas, publica, atribuye ventas o certifica una hipotesis. Se activa por una decision comercial concreta; no exige ventas o estas fuentes a proyectos personales.

## Fuentes Canonicas Y Sensibilidad

Adoptar fuentes existentes por campo antes de crear rutas preferidas. Auditoria, perfiles y oferta conservan su autoridad/version; no copiar esas fichas a un plan comercial. Investigacion y resultados potencialmente sensibles quedan bajo `negocio/`, fuera de contexto/estado/chat. Panel y calculo son lectura con consentimiento temporal; no hay escritura financiera, datos reales o servicios externos implicitos.

| Fuente preferida | Autoridad |
|---|---|
| `negocio/investigacion/<id>.md` | Evidencias/citas minimizadas, procedencia, fecha, naturaleza y limites, contradicciones e inferencias por separado |
| `negocio/pruebas/<id>/prueba.md` | Pregunta, referencias a oferta/perfil/versiones, materiales/accion, responsable, limites, autorizacion, estado y criterio de revision |
| `negocio/pruebas/<id>/metricas.csv` | Definiciones operativas de medicion, no resultados editables |
| `negocio/pruebas/<id>/observaciones.csv` | Registros fuente, no previsiones o respuestas de personas simuladas presentadas como observacion real |
| `negocio/pruebas/<id>/revision.md` | Interpretacion provisional, evidencia a favor/en contra, incertidumbre y recomendacion; decision humana por referencia a su fuente |

El calculo es derivado efimero con huellas de los tres archivos, no una nueva tabla editable o timeline del journal tecnico. Una revision puede citar una fraccion calculada junto a huellas/version/periodo, pero no sustituye sus fuentes ni alimenta otro contador canonico. Cambiar evidencia exige recalcular. No se copian cifras o citas sensibles al resumen del proyecto: solo referencias y siguiente accion.

## Investigacion Trazable

Estratega interpreta material aportado, investigacion primaria autorizada y senales publicas por separado. Cada evidencia util tiene ID, fuente local o publica sin credenciales, fecha de observacion/captura, cita o senal contextualizada, naturaleza, segmento por referencia, limite/sesgo y decision afectada. Registrar tambien contradicciones, mal encaje y ausencia de evidencia; no votar por numero de citas repetidas o crear un perfil por comentario. Las inferencias no se vuelven hechos por estar en un documento.

No guardar nombres, direcciones, contactos, IDs privados, transcripciones completas o URLs sensibles para hacer trazable un hallazgo. Pseudonimos no implican anonimato garantizado. Reutilizar una fuente autorizada no autoriza navegar cuentas o contactar a nadie. Simulacion sirve para ensayar el metodo, nunca como entrevista, demanda o validacion real. No hay cuota universal de entrevistas o plataformas obligatorias.

## Definicion De La Prueba

En su MD, tres lineas unicas y exactas permiten identificar la prueba al calcular:

```text
ID: PR-01
Version: 1
Estado: propuesta
```

Estados: `propuesta`, `acordada`, `no_realizada`, `detenida`, `ejecutada`. Acordar no ejecuta ni autoriza contactos/cuentas/gasto. Versionar cambios materiales de pregunta, oferta, publico, definicion o limites, con motivo y acuerdo cuando proceda; no mover umbrales para ocultar un resultado adverso. Registrar no realizadas/detenidas y sus causas.

## CSV De Medicion

Encabezado exacto de `metricas.csv`:

```csv
id,tipo,numerador,denominador,modo,entidad,cohorte,desde,hasta,naturaleza,cobertura,fuente
```

Encabezado exacto de `observaciones.csv`:

```csv
id,fecha,tipo,unidad_id,entidad,cohorte,naturaleza,fuente
```

IDs y tipos son identificadores simples sensibles a mayusculas, conservados literalmente; no contienen nombres/contactos reales. `entidad` explica que representa una unidad (persona, oportunidad, sesion u otra pertinente); `unidad_id` relaciona registros de esa entidad sin datos identificativos. Cohorte explicita, no mezcla automatica. Fechas calendario `YYYY-MM-DD`, ventana inclusiva en UTC. Naturaleza `observado` o `simulado`, sin sumar ambas ni introducir previsiones. Cada observacion tiene fuente y ID unico; repeticion del mismo ID invalida el calculo en vez de deduplicarlo en silencio. IDs de unidad repetidos son posibles: conteo de eventos los cuenta, unidades unicas no.

Tipo `conteo`: modo `eventos` o `unidades_unicas`, denominador vacio. Tipo `proporcion`: solo `unidades_unicas`, eventos numerador/denominador distintos y unidades del numerador contenidas en la base registrada. La fraccion no acredita secuencia temporal, causalidad o conversion atribuida. Una unidad con respuesta sin base en cobertura completa es inconsistencia; no se recorta a cien por ciento.

Cobertura `completa`, `parcial` o `desconocida` es una declaracion sustentada por `fuente`, no verificacion automatica. Solo desconocida admite fuente vacia. No declarar completa solo porque el CSV no contiene mas filas. Unidades/eventos no registrados pueden existir; comprobar retrasos, duplicacion semantica, alcance y sesgos antes de interpretar.

## Calculo Y Lectura

`medicion-pruebas.mjs` valida y calcula desde texto; `operaciones/medicion-proyecto.mjs` usa el lector seguro con opt-in sensible. No escribe ni accede a servicios. Las tres fuentes deben ser distintas, de una misma carpeta protegida; se revalidan sus huellas antes de devolver el resultado. Esto detecta cambios observados, no promete transaccion multifichero, CAS del SO o coherencia frente a editores no cooperantes. Se usan exactamente los bytes cuya huella aparece en el resultado.

- No ejecutada: resultado ausente, no tasa cero. Registros en prueba no ejecutada son inconsistencia.
- Cobertura parcial/desconocida: registros disponibles separados, resultado no calculable. Ausencia de medicion no es ausencia de respuesta.
- Cero con cobertura completa: conteo cero valido; proporcion cero solo si existe base mayor que cero.
- Base cero: no porcentaje; `0/0` nunca se muestra como cero por ciento.
- Proporcion valida: fraccion exacta y porcentaje derivado a dos decimales, mitad hacia arriba; no falsa precision estadistica.
- Resultados simulados: solo ensayo, incluso si el calculo es correcto. Cobertura completa no acredita representatividad, mercado o veracidad.

Comparar solo definiciones, cohortes, ventanas, naturalezas y bases compatibles. No hay calculo de ingresos, beneficio, impuestos, ROI o umbral de exito universal. Un resultado negativo no autoriza cerrar servicios ni una cifra favorable crecer. El Estratega recomienda con alternativas, incertidumbre, coste del siguiente paso y condicion de revision; el titular decide. Conservar la evidencia contraria y los datos faltantes, no narrar solo el caso favorable.
