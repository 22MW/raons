---
name: auditar-web-existente
description: Orquestar una web existente desde un baseline proporcional hasta ejecutar y verificar el alcance autorizado.
---

# Auditar Web Existente

## Responsabilidad

Skill del Jefe de Proyecto. Clasifica el escenario, coordina solo los diagnósticos necesarios y lleva el alcance autorizado hasta verificación. Puede resolver ajustes directos y persistir coordinación; delega el criterio y la implementación no triviales.

## Entrada

- `00-proyecto/inventario-activos-accesos.md`.
- URL o identificación inequívoca de la web.
- Objetivo declarado por el usuario.

Si falta el inventario, activar primero `inventario-activos-accesos`. Registrar el modo `web_existente` mediante `revision-estado`.

Esta skill orquesta una web operativa: puede ser WordPress o cualquier otra plataforma. Las auditorías `auditoria-tecnica-wordpress`, `auditoria-seguridad-wordpress` y los canales/plugins WP se usan solo cuando el sitio es WordPress; para otra web se aplica un baseline equivalente de su stack con `implementar-incremento`/`preparar-entorno-proyecto`. El baseline y los lotes siguen siendo proporcionales al objetivo.

## Escenario

Confirmar una sola clasificación:

- `A_rediseño`: rediseño completo conservando lo útil y planificando transición.
- `B_auditoria_correccion`: auditoría y corrección técnica, estructural o de seguridad sin rediseño.
- `C_cambios_visuales`: cambios visuales acotados sobre estructura y contenido existentes.

No elegir por el usuario cuando la intención sea ambigua. Pedir una aclaración breve.

## Baseline De Solo Lectura

Antes de cualquier plan, registrar como confirmado, no confirmado o no aplicable:

- staging o clon;
- datos vivos;
- backup reciente;
- acceso administrativo y a archivos;
- canales técnicos disponibles;
- límites de verificación.

Delegar solo las capas necesarias:

| Capa | Especialista y skill | A | B | C |
|---|---|---:|---:|---:|
| Técnica | Desarrollador, `auditoria-tecnica-wordpress` | sí | sí | focalizada |
| Seguridad | Desarrollador, `auditoria-seguridad-wordpress` | sí | sí | si hay riesgo |
| URLs | Estratega, `capturar-urls-existentes` | sí | si afecta navegación, contenido o SEO | no por defecto |
| Identidad actual | Creativo, `revisar-identidad-visual` | sí | no por defecto | sí |

Outputs bajo `00-proyecto/auditoria-web-existente/`:

- `auditoria-tecnica.md`;
- `auditoria-seguridad.md`;
- `inventario-urls.csv` si aplica;
- `identidad-visual-actual.md` si aplica.

Toda auditoría es read-only. Cada hallazgo debe diferenciar evidencia, declaración del usuario, supuesto y `no_verificado`. Sin acceso suficiente no se finge el estado real.

Si el usuario o la evidencia ya describen un proceso manual/repetitivo relacionado con el alcance, el Estratega puede aplicar `automatizacion-procesos` en modo `detectar`. No añadir una auditoría de automatización ni preguntas genéricas al baseline cuando no existe esa señal.

## Plan De Intervención

El Jefe coordina la consolidación de `00-proyecto/auditoria-web-existente/plan-intervencion.md` a partir de las síntesis de los especialistas. No reinterpreta diagnósticos técnicos ni creativos.

El plan debe contener:

- objetivo, escenario y baseline;
- hallazgos priorizados con fuente;
- alcance incluido y excluido;
- artefactos y sistema afectados;
- entorno exigido y tratamiento de datos vivos;
- lotes independientes con prioridad, responsable, dependencias, aceptación, QA y rollback;
- riesgos, supuestos, limitaciones y siguiente paso.

El usuario valida las decisiones y el alcance antes de intervenir. Si autoriza expresamente uno o varios lotes definidos y su entorno, no se pide permiso de nuevo para cada archivo o subpaso normal.

## Ejecución Lote Por Lote

Tras validar el plan:

1. Delegar al Desarrollador `preparar-entorno-wordpress` cuando el lote requiera intervención real.
2. Exigir veredicto `listo_para_implementacion: si` para el entorno del lote.
3. Presentar el alcance, entorno, pruebas y rollback de los lotes que puedan autorizarse juntos.
4. Solicitar autorización solo para el conjunto aún no cubierto.
5. Delegar su ejecución al especialista responsable.
6. El responsable ejecuta el QA normal del lote; delegar QA adicional solo si requiere otro criterio.
7. Solicitar publicación por separado si procede.
8. Pasar al siguiente lote solo después de cerrar el anterior o documentar su bloqueo.

Una autorización concreta puede cubrir varios lotes enumerados. No mezclar hallazgos nuevos silenciosamente: un P0 solo detiene lo que no pueda continuar de forma segura y se incorpora como cambio de alcance cuando exceda lo autorizado.

Producción con datos vivos queda bloqueada sin staging o clon operativo y backup confirmado, salvo una justificación excepcional explícita incorporada al plan. Base de datos, uploads y archivos requieren planes diferenciados.

## Reglas Por Escenario

### A. Rediseño

- Completar solo las capas LMB afectadas.
- Validar estrategia, arquitectura y flujo visual cuando apliquen.
- Declarar autoridad única de estilos antes de construir.
- Toda redirección 301 parte de un mapa validado.
- En lo visual, usar contexto derivado y protocolo de redesign completo de Taste por adaptador; preservar contenido, URLs, tracking y marca dentro del alcance. No aplicar numeros inventados ni font swap por defecto de redesign-skill.
- Construir demo/primer template o piloto, ejecutar `auditar-ui` y fidelidad independiente, iterar y validar visualmente antes de expandir. La exploracion solo se abre si hay una pregunta real; Stitch no condiciona el recorrido.

### B. Auditoría Y Corrección

- Priorizar P0 seguridad, P1 estructura y P2 deuda según evidencia.
- Tras los lotes ejecutados, el Jefe consolida `informe-correcciones.md` desde los retornos ya disponibles; no delega solo para escribirlo.
- El informe precede a la autorización final de publicación.

### C. Cambios Visuales

- Si el cambio altera decisiones normativas, actualizar dirección de arte y `DESIGN.md` antes de implementar.
- Declarar autoridad de estilos.
- Validar un piloto representativo antes de expandir a otros templates.
- QA mediante `auditar-ui`; `revisar-fidelidad-visual` en contexto nuevo para cambios materiales y `revisar-motion` solo si corresponde. No reconstruir un framework ni cargar tres upstream para una correccion localizada.

## Cambios Posteriores

Un cambio tras validar el plan se incorpora mediante `cambio-alcance` como lote adicional o revisión del plan. Solo reabrir el plan completo si existe contradicción real.

## Estado

Actualizar `/estado-proyecto.md` mediante `revision-estado` únicamente cuando cambie un checkpoint: escenario, plan, lote, entorno, publicación o bloqueo relevante. El detalle permanece en auditorías y plan.

Registrar a alto nivel:

- escenario;
- plan: pendiente, generado, validado, en ejecución, concluido o desactualizado;
- lote actual y estado;
- entorno y datos vivos;
- siguiente paso y bloqueos.

## Completitud

La orquestación queda completa cuando el plan está validado y cada lote autorizado está verificado, bloqueado con causa o publicado con autorización. Ningún cambio se ejecuta por el mero hecho de terminar la auditoría.
