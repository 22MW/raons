# Operacion Del Proyecto

Contrato de continuidad y operacion local. Complementa `sistema-lmb/contratos/proyecto-vivo.md`; no crea un gestor de tareas, contabilidad, un scheduler ni conexiones. Se adopta por necesidad, manteniendo una fuente canonica por dato y las rutas existentes.

## Fuentes Y Responsables

| Fuente preferida | Responsable | Autoridad |
|---|---|---|
| `estado-proyecto.md` | Jefe, `revision-estado` | Unico resumen para reanudar; referencia decisiones, prioridades y fuentes, sin copiarlas |
| `estado/PRIORIDADES.md` | Jefe, `priorizar-proyecto` | Frente vigente y diferidos con condicion de revision |
| `estado/DECISIONES.md` | Responsable de la decision; coordina Jefe | Decision material, fuente de acuerdo, fecha/version, motivo e impacto |
| `estado/IDEAS.md` | Jefe, solo si merece conservarse | Ideas solicitadas sin incorporarlas al alcance o convertirlas en tareas |
| `negocio/finanzas.csv` | Registro manual del titular; revision acotada del Estratega | Movimientos declarados, no acceso bancario ni libro contable certificado |
| `negocio/oferta.md` | Estratega | Oferta/precio solo si no hay otra fuente adoptada |
| `negocio/propuestas/` | Estratega | Escenarios y cambios propuestos; referencia la oferta vigente sin modificarla |
| `editorial/` | Redactor con finalidad del Estratega | Tono, fichas documentales y piezas segun `sistema-lmb/contratos/operacion-editorial.md` |
| `workflows/<id>.md` | Jefe; criterio tecnico del Desarrollador cuando haga falta | Procedimiento manual o asistido, no automatizacion activada |
| `integraciones/REGISTRO.md` | Desarrollador | Metadata de servicios/capacidades, nunca secretos ni configuracion de acceso |

No se crean todos estos archivos por iniciar una sesion. Una cuenta puede tener ficha en el contenedor documental editorial, pero no carpeta de proyecto, aplicacion o repo propio. Las piezas y los procedimientos referencian oferta, perfiles y marca vigentes; no mantienen copias editables.

## Preparar Y Cerrar Sesion

Preparar: leer el resumen y solo sus fuentes pertinentes/autorizadas; contrastar versiones, bloqueos, alcance, permisos y prioridad. No abrir finanzas, cuentas o rutas externas por rutina. Proponer o ejecutar la siguiente accion dentro del encargo; no iniciar otra entrevista cuando el contexto basta. Una discrepancia se conserva como pendiente, no se resuelve inventando acuerdo.

Cerrar: en checkpoint relevante, registrar resultado comprobado, decisiones realmente acordadas, fuente/version afectada, pendientes y una accion segura. `estado-proyecto.md` se actualiza con `revision-estado`; no crear otra memoria de sesion ni un diario por cada llamada. Abrir/cerrar no implica procesos, recordatorios o vigilancia automatica y no confirma publicaciones.

## Finanzas Manuales Y Sensibilidad

Solo registro manual autorizado y fixtures propios. No se conectan bancos, pasarelas, WooCommerce, hojas externas ni datos financieros de LMB/clientes. No se solicita ni guarda cuenta bancaria, tarjeta, credencial, datos personales de pagadores o comprobantes privados en Markdown/CSV. Datos desconocidos no son cero; no completar ingresos, costes, beneficios o impuestos con estimaciones plausibles.

El CSV preferido usa encabezado exacto `id,fecha,tipo,concepto,importe,moneda,naturaleza,fuente`. `tipo`: `entrada` o `salida`; `naturaleza`: `observado`, `previsto` o `simulado`; fecha calendario `YYYY-MM-DD`; importe positivo expresado como texto decimal sin moneda, formula ni separador de miles; moneda declarada de tres letras mayusculas. `id` unico y fuente obligatoria. Una correccion conserva su motivo en la fuente/historial pertinente, no elimina registros por intuicion.

`sistema-lmb/contratos/finanzas-manuales.mjs` valida formato y unicidad sin devolver cifras ni calcular totales. No verifica la verdad de un dato, la existencia de una divisa, conciliacion, fiscalidad, beneficio o solvencia; no mezcla monedas ni observado/previsto/simulado. Antes de comprometer un cambio de precio, distinguir precio actual por referencia, escenario propuesto, costes que faltan, incertidumbre y decision pendiente. Guardar una propuesta NO cambia el precio vigente ni autoriza modificar sistemas reales. No presentar inferencias como consejo contable, fiscal o financiero profesional.

La carpeta `negocio/` es sensible por defecto: no se precarga en panel, busqueda, resumen o herramientas de lectura publicas. Revelar requiere una accion explicita y limitada, y el panel es solo lectura para esa area. No copiar numeros al contexto breve, estado, editorial o chat. La proteccion de interfaz evita exposicion accidental, no cifra el disco ni protege frente a otro proceso con acceso al usuario local. El titular puede editar su fuente manual fuera del panel bajo su alcance autorizado.

## Workflow Operativo

Crear solo cuando exista un proceso recurrente util; no confundir una ocurrencia con una automatizacion. Minimo: ID/version, finalidad y responsable, trigger humano, entradas por referencia, pasos manuales/asistidos, salidas y criterio de terminado, validacion humana, errores y punto de reanudacion. Marcar propuesta, listo, ejecutado o bloqueado con evidencia; un procedimiento escrito no se ha ejecutado.

Ejemplo permitido: producto nuevo -> comprobar datos -> redactar guion de short -> revisar -> preparar actualizacion de catalogo. Un guion no es video producido, una pieza revisada no esta publicada y un catalogo local no implica cambio remoto. Registrar lo realizado y el siguiente punto, no una aprobacion supuesta. No exigir n8n: si aparece repeticion costosa, usar `automatizacion-procesos` para valorar opciones y despues la especializacion elegida con permiso independiente.

## Registro De Integraciones

Cada entrada registra ID, capacidad/servicio declarado, proposito, canal por referencia, entorno, estado (`propuesto`, `disponible_sin_verificar`, `verificado` o `retirado`), evidencia/fecha, alcance permitido, responsable, limite y proxima comprobacion. `verificado` exige evidencia real de ese entorno, no que un producto exista en internet. Un procedimiento manual puede resolver la capacidad sin proveedor.

Solo metadata: no tokens, valores de credenciales, headers, URLs con credenciales o parametros sensibles, nombres de cuentas personales, IDs privados, volcados, rutas de almacenes secretos o configuraciones copiadas de otro workspace. Basta `credencial configurada externamente` si es cierto; si no, `acceso no configurado`. Registrar una propuesta no instala, conecta o concede acceso. Una ruta externa de codigo se registra separada en la fuente de canales con autorizacion, sin junction ni lectura automatica.

## Evidencia

Investigacion de clientes y memoria/medicion de pruebas comerciales siguen `sistema-lmb/contratos/pruebas-comerciales.md`, sin duplicar perfiles/oferta, resultados editables o datos sensibles en el resumen. Contar registros y proporciones no es contabilidad, causalidad o validacion de mercado; su consulta requiere el mismo consentimiento sensible de lectura.

Separar instrucciones, artefactos de simulacion, operaciones reales sobre fixtures, conversacion de agentes, QA visual y aprobacion humana. Solo declarar comprobado lo ejecutado. No incluir informacion sensible en evidencias publicas, capturas por defecto, errores o logs.
