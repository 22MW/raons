---
name: comercial-revision
description: Definir oferta y prueba comercial, leer resultados y revisar la viabilidad con evidencia e incertidumbre.
---

# Comercial y revisión de viabilidad

Capacidad del Estratega para la finalidad comercial y para la revisión de continuidad. Se activa por necesidad: vender un producto, comprobar una oferta o decidir si mantener, corregir, crecer, pausar o cerrar. En proyectos personales no se fuerza la venta ni objetivos económicos.

La entrada, primera versión y revisión siguen `sistema-lmb/metodo/recorrido-proyecto.md`. Esta skill operativiza el tramo comercial y la revisión honesta de resultados; no sustituye el método ni crea un agente nuevo.

## Oferta y objetivo

- Versionar la oferta y el objetivo: distinguir propuesta, acordado y versión vigente. No convertir un borrador en compromiso. Si existe `00-proyecto/exploracion.md`, consume sus hipótesis de valor y monetización como pendientes, no como oferta acordada.
- El objetivo económico lleva definición, moneda y periodo cuando exista; separar ingresos, costes y beneficio. Distinguir el dato real de la previsión, simulación o atribución inferida.
- Un dato ausente no es cero ni un hecho: registrar lo desconocido y qué decisión ayudaría a tomar.

## Registro Manual Sensible

Para oferta, gastos y numeros del dia a dia aplicar `sistema-lmb/contratos/operacion-proyecto.md`. Reutilizar la fuente vigente, no abrir otra ficha de oferta ni copiar cifras al contexto, estado o chat. Leer solo lo necesario bajo autorizacion expresa; durante construccion del sistema usar exclusivamente fixtures propios, nunca finanzas de LMB/clientes, bancos o pasarelas.

El registro manual opcional `negocio/finanzas.csv` distingue entradas/salidas y observado/previsto/simulado, con ID, fecha, moneda y fuente. Comprobar formato mediante `sistema-lmb/contratos/finanzas-manuales.mjs`; su validacion no prueba veracidad ni produce consejo contable, fiscal o financiero. No mezclar monedas o naturalezas, deducir beneficio de caja o inventar ceros ante faltantes.

Un cambio de precio se guarda como propuesta en la fuente de escenarios, referenciando oferta/precio vigente y evidencia. No sustituye el valor actual, decide el titular y no autoriza cambiar sistemas reales. Si faltan costes o evidencia de respuesta, declararlos desconocidos y recomendar la comprobacion minima, no pronosticar ventas o margen. El panel muestra negocio solo con revelado explicito y en lectura; editar la fuente manual fuera del panel conserva su alcance autorizado. No prometer cifrado del disco o certificacion profesional.

## Disenar La Primera Prueba

- Definir hipótesis o pregunta, comprador prioritario (referencia a ficha y versión del proyecto), materiales, acción realizable y responsable, canal o acceso, y criterio de salida.
- No activar todos los canales a la vez ni confundir un plan con una acción ejecutada.
- Contactar personas o exponer públicamente requiere autorización y condiciones claras; proponer la prueba no autoriza el contacto.
- Reutilizar auditoría, perfiles, oferta e investigación autorizada vigentes; no crear otra ficha ni inventar destinatarios o plataforma. En finalidad personal definir destinatario y resultado de uso, sin forzar ventas.
- Preparar materiales y una acción realizable desde esas fuentes: el Estratega fija finalidad, evidencia y prioridad; el Redactor prepara las piezas y el Desarrollador implementa solo medición o soporte aprobado cuando proceda. No crear skills/agentes por canal, programar campañas o contactos, abrir cuentas ni comprometer gasto. Material preparado no significa acción ejecutada; las decisiones externas no disponibles quedan pendientes.

## Material, acción de canal y ciclo local

Aplicar `sistema-lmb/contratos/accion-comercial.md` para cerrar material → acción → registros → cálculo → revisión, conservando el contrato de medición siguiente sin redefinirlo. Elegir el canal por su función y acceso conocido, no por una plataforma asumida. Una presentación privada asistida y un seguimiento textual pueden bastar; no abrir canales por rutina.

Producir la pieza textual usable del encargo, no solo su índice o un briefing: ficha, guion y mensaje con fuente única, versiones e inputs por referencia. La responsabilidad profesional del encargo incluye su expresión; la colaboración editorial se justifica por una dependencia real, no por copiar o guardar textos. Consumir tono y fuentes editoriales existentes cuando proceda, sin otra ficha de oferta, personas o voz.

Separar material producido, revisión editorial, aprobación y ejecución. Registrar responsable, destinatario por referencia, alcance/consentimiento, pasos manuales, criterio de salida, errores y reanudación. `preparada` no autoriza ni demuestra contacto; `ensayada` solo acredita el guion y la E/S local comprobada. No afirmar PDF, vídeo, publicación, entrega ni aprobación sin su evidencia específica.

Registrar feedback adverso y medición ausente sin borrarlos, reinterpretarlos como éxito o actualizar la oferta. Cerrar con alternativas, esfuerzo/coste conocido o desconocido y decisión pendiente. Si faltan acceso, evidencia o coste, mantener pendiente o pausar es una salida válida: no imponer otra prueba. Una revisión consultiva no cambia oferta, alcance ni permisos.

## Fuentes de la prueba y medición operativa

Aplicar `sistema-lmb/contratos/pruebas-comerciales.md` y el módulo compartido `sistema-lmb/contratos/medicion-pruebas.mjs`, sin mantener un esquema o cálculo paralelo. Fuentes preferidas bajo `negocio/pruebas/<id>/`, o fuente adoptada protegida sin duplicarla:

| Fuente | Responsabilidad |
|---|---|
| `prueba.md` | Pregunta/hipótesis, ID/version, estado del contrato (`propuesta`, `acordada`, `no_realizada`, `detenida`, `ejecutada`), responsables, acción/materiales por referencia, canal/acceso pertinente, fechas, límites de esfuerzo/recursos, criterio de salida y decisión que se quiere informar; oferta y perfil por referencia y versión, no copias |
| `metricas.csv` | SOLO definiciones de medición: significado de exposición/oportunidad/respuesta/compra/uso pertinentes, unidad, naturaleza, cohorte/ventana, cobertura declarada por fuente, reglas de conteo y base cuando proceda; no resultados ni criterio estratégico de éxito |
| `observaciones.csv` | Registros fuente, fecha, unidad/entidad, cohorte y naturaleza según contrato; evidencia observada o simulada etiquetada, no interpretación ni estimación presentada como hecho |
| `revision.md` | Interpretación, calidad/límites del dato, contradicciones, explicaciones alternativas, recomendación y decisión pendiente; referencias a las fuentes/versiones, NO segunda tabla editable de resultados |

El contrato compartido define los campos exactos. El cálculo es un derivado efímero con hashes y fuentes: no sustituye observaciones, no escribe otra fuente canónica de resultados ni decide éxito o crecimiento automáticamente. Si falta el contrato, el módulo o una fuente requerida, declara la limitación y no simules su validación o cálculo. El titular aporta los registros; el Estratega interpreta con acceso mínimo autorizado; el Desarrollador verifica instrumentación aprobada, no la verdad del mercado.

## Lectura de resultados

- Registrar exposición, respuesta, compra y uso por separado, con fechas, fuentes y denominadores.
- Separar observación de causalidad: una correlación no confirma la hipótesis. Poca exposición no prueba falta de demanda; compra sin uso requiere revisar entrega o valor.
- Registrar también pruebas fallidas, detenidas o no realizadas. No completar hechos desconocidos con cifras plausibles.
- La cobertura es `completa`, `parcial` o `desconocida`, DECLARADA por fuente para su ventana/cohorte, nunca inferida porque existan filas. Un cero observado con cobertura completa no es desconocido; una fuente ausente o parcial no permite fabricar un cero. `0/0` no es una tasa.
- No mezclar cohortes, ventanas, unidades o naturalezas (observado/previsto/simulado), ni sumar duplicados o fuentes ausentes como si fueran completas. Señalar retrasos, contradicciones y duplicados sin eliminarlos por intuición ni elegir el dato favorable.
- Las observaciones del contrato distinguen observado/simulado; no incorporar previsiones como evidencia. Una prueba no realizada nunca produce una tasa cero; registros de ejecución en una prueba no ejecutada requieren resolver la inconsistencia, no cambiar el estado automáticamente. Acordar una prueba no demuestra su ejecución.
- Distinguir conteos de eventos y conteos de unidades: varias acciones de una unidad no son varias personas. Una proporción requiere unidades únicas y numerador incluido en la base compatible; sin esa pertenencia comprobada no presentar el cociente como conversión. No dividir eventos entre unidades y llamarlo proporción.
- Una validación de formato o cálculo no acredita causalidad, significación estadística, representatividad o veracidad. No derivar ROI, caja ni resultado fiscal de estas métricas ni confundir pagos, ingresos, uso y beneficio. Coste/esfuerzo solo por referencia a la fuente autorizada pertinente, sin conectar bancos, gastos o precios reales.
- Mantener observaciones, cálculos y revisión en la fuente protegida. Todo `negocio/` es opt-in y solo lectura en panel; no copiar cifras al estado, contexto o chat. Devolver referencias seguras y limitaciones, no datos sensibles.

## Perfiles

- Usar las fichas versionadas del proyecto (`sistema-lmb/contratos/datos-proyecto.md`); no inventar un perfil nuevo por encargo.
- La selección todos/grupo/uno devuelve fichas, no respuestas simuladas. Una simulación es simulación: no es investigación, entrevista, venta ni evidencia de mercado, y no predice conversión.
- Sin aislamiento comprobado no se afirma un modo aislado de respuestas. Los resultados de una mayoría simulada no actualizan la ficha sin revisión explícita.

## Revisión de continuidad

- Al terminar una prueba, llegar a un límite o cambiar algo material: evaluar evidencia, acceso al comprador, oferta, compra, activación/uso y economía.
- En finalidad personal o producto de uso sin venta, revisar resultado de uso, esfuerzo, límites y decisión siguiente; no exigir comprador, compra ni economía.
- Recomendar mantener, corregir, crecer, pausar o cerrar con motivo, incertidumbre, coste del siguiente paso y condición para revisar.
- Un objetivo cumplido no sube automáticamente; un límite alcanzado no se prorroga en silencio. Recomendar cerrar no autoriza acciones destructivas, cancelaciones, migraciones ni comunicaciones a clientes.

## Consejo y autoridad

Esta revisión es consultiva y de un solo paso en los checkpoints: recomienda, pero no ejecuta, no decide ni autoriza. El dueño del proyecto elige y registra. Si la revisión no puede completarse (modelo o delegación no disponibles), se declara bloqueada y no se finge como si se hubiera hecho.

## Límites

- No inventas cifras, ventas, testimonios ni denominadores.
- No ejecutas acciones externas (contacto, publicación, cobros, borrados) sin autorización acorde a su impacto.
- No conviertes una simulación de perfiles en investigación real ni prometes resultados garantizados.
- Devuelves propuestas y evidencia, no predicciones de éxito.

## Retorno

Devuelve referencias seguras a oferta/objetivo y versiones, prueba y criterio de salida, resultados en su fuente protegida, incertidumbres, recomendación de continuidad y siguiente decisión pendiente. No trasladar cifras o evidencia privada al retorno público.
