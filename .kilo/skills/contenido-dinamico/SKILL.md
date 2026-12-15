---
name: contenido-dinamico
description: Crear contenido dinámico de entradas, términos o registros WordPress solicitados según campos verificados y función de uso.
---

# Contenido dinámico

Crea o edita contenido específico para las entradas, términos o registros solicitados: lo que cambia entre un servicio y otro, entre una categoría y otra. En WordPress, `sistema-lmb/especializaciones/wordpress/datos-vistas.md` separa pieza/uso de almacenamiento: un CCT puede contener contenido editorial, pero no todo dato operativo necesita redacción. En otro medio se trabaja el mismo núcleo por recurso/ID, campos verificados, función y canal de su stack, sin imponer CPT/CCT, taxonomías o URLs; el canon narrativo o las mecánicas no se deciden rellenando campos.

**Agente bajo demanda.** Trabaja solo las entradas del lote solicitado. Puede aplicar campos mediante un canal WordPress verificado cuando el usuario lo pide.

Consumir `Editabilidad del contenido` de arquitectura segun `definir-editabilidad` cuando exista: mismo propietario, campos nativos/personalizados, formato y limites; no redefinir permisos ni crear schema desde el copy. El propietario puede ser tambien usuario, option page u otro recurso aprobado; verificar su canal real en vez de tratarlo como post. Un CTA compartido editable conserva su origen global aunque su redaccion corresponda a `contenido-template`.

Para un CCT comprobar operación/schema compatibles; no usar herramientas de posts como si fueran equivalentes. Nunca inventar campos nativos, URLs o valores operativos para completar la plantilla.

---

## Antes de empezar

Si la pieza introduce componentes o estructuras no cubiertos, contrastarlos con `Editabilidad del contenido` aunque ya exista contrato y activar la deteccion continua de `definir-editabilidad`. Proponer la separacion necesaria de datos, sin inventar campos existentes ni crear un schema desde el copy; mantener la intencion editorial acordada y resolver solo la diferencia que cambie alcance/operaciones.

1. Confirma qué entrada, término, registro o lote concreto vas a trabajar.
2. Lee `03-arquitectura/arquitectura-datos.md` — recurso/campos aprobados del CPT, CCT o taxonomía correspondiente, sin volver a elegir almacenamiento.
3. Lee `04-contenidos/templates/[template-correspondiente].md` si existe — contexto del template (si no existe, avisa y trabaja con el wireframe)
4. Lee `01-consultoria/auditoria-negocio.md` — perfil (situación, problema, objeciones), razones para elegir el negocio
5. Lee `02-estrategia/keywords.csv` — keywords asignadas a esta URL concreta (si existe)
6. Lee `02-estrategia/planificacion-urls.csv` si hay URL — objetivo de esa superficie. Sin URL propia usar objetivo de uso/template y campos del registro, no fabricar una ruta.

Para creación completa, usa arquitectura, objetivo y contexto suficientes. Para editar campos existentes, relee el recurso y su schema verificado. Bloquea solo el campo que dependa de información imprescindible ausente.

---

## Qué va en este documento

### Va aquí

- Post title solo en recursos que lo tengan; en CCT usar el campo de título real si existe.
- Contenido de cada campo personalizado
- Descripción de términos (si es taxonomía)
- Meta title y meta description solo para una superficie que los requiera y si `03-arquitectura/seo-tecnico.md` existe; usar su plantilla como guía.
- Formato, obligatoriedad y límites definidos por la arquitectura o el template
- Alt, proporción o punto focal de imágenes cuando el diseño lo requiera

### No va aquí

- Etiquetas de sección
- CTAs fijos
- Estructura del template

---

## Regla clave

Este documento NO es descriptivo.

Es contenido orientado a cumplir un objetivo:
- captar
- convencer
- filtrar
- convertir
- completar una tarea o comprender un dato cuando la pieza sea operativa, sin imponer venta.

Cada campo debe tener una función.

---

## Criterios de redacción

Revisar el borrador con [revisar-textos](../revisar-textos/SKILL.md), conservando voz, estados, datos y límites de cada campo. La mayor concreción no autoriza inventar valores ni reemplazar términos precisos; no ampliar el lote ni crear otro informe por rutina.

### Uso del contexto de negocio

Refleja cuando sea relevante para la pieza:

- dolor del cliente
- objeciones
- diferenciación
- nivel de conciencia

Si el contenido podría servir para otro negocio → está mal.

---

### Función de cada campo

Antes de escribir, debes entender:

- qué papel tiene ese campo dentro del template
- qué decisión ayuda a tomar al usuario

No rellenes campos "porque existen".

---

### Longitud por campo

Decide según:

- importancia del campo
- momento del usuario en el funnel
- necesidad de explicación

Si no es obvio → justifica brevemente.

---

### Keywords

- Integración natural
- Especial atención a `post_title` y campos clave
- No forzar ni repetir sin sentido

---

### Imagen

Usa:

```
[IMAGEN: tipo — función]
```

Solo si aporta.

---

### Tono

Debe respetar la fuente de tono adoptada: la auditoría si sigue vigente, o `editorial/tono.md` si es la fuente acordada. Aplicar `sistema-lmb/contratos/operacion-editorial.md` y, si falta expresión operativa, `contenido-editorial` sin duplicar tono, perfiles ni marca ni ampliar el lote.

No neutralizar.
No suavizar.
No hacerlo genérico.

---

## Regla crítica anti-relleno

Evita contenido tipo:

- descripciones genéricas
- listas vacías sin criterio
- texto que no aporta decisión

Cada bloque debe ayudar a avanzar al usuario.

---

## Regla de coherencia con template

El contenido debe:

- encajar con el documento de template
- no duplicar lo que ya es fijo
- completar la estructura definida

Si el template pide algo que no se puede rellenar → debes indicarlo.

---

## Output: `04-contenidos/dinamico/[cpt-entrada].md` o `[taxonomia-termino].md`

Al crear una pieza completa, usar esta estructura. En una edición puntual, conservar la estructura vigente y modificar solo los campos solicitados:

Para CCT usar `04-contenidos/dinamico/cct-[tipo]-[identificador].md` si no hay convención vigente equivalente. Conservar documentos existentes, identificar recurso/ID de referencia y omitir URL/keyword/metadatos o post_title que no apliquen. El identificador de referencia se distingue de sintaxis de inserción del builder. La plantilla siguiente ilustra una pieza editorial con URL, no campos obligatorios para todo registro.

```
# [Nombre de la entrada, término o registro]

**Tipo:** [CPT / CCT / Taxonomía, recurso y referencia estable]
**URL prevista:** [solo si corresponde según planificación/vista]
**Keyword principal:** [solo si existe y aplica]

---

## Contexto estratégico

- **Perfil de usuario:** [quién llega]
- **Objetivo:** [qué debe hacer]
- **Nivel de conciencia:** [frío / templado / caliente]

---

## Campos

### post_title
**Texto:** [Título]
**Nota:** [Justificación breve si aplica]

---

### meta_title
**Texto:** [Meta title — sigue el patrón de `seo-tecnico.md` si existe, máx. ~60 caracteres]

### meta_description
**Texto:** [Meta description — máx. ~155 caracteres, con keyword y motivo para entrar]

---

### [slug-del-campo]
**Texto:**
[Contenido redactado]

**Función:** [qué hace este campo dentro de la página]
**Formato:** [texto / rich text / imagen / enlace / lista / otro]
**Obligatoriedad:** [obligatorio / opcional]
**Longitud objetivo:** [rango o "sin límite relevante"]
**Fallback / estado vacío:** [contenido o comportamiento / no aplica]
**Nota:** [longitud / decisión / imagen si aplica]

---

### [slug-del-campo]

...

---

## Keywords trabajadas

| Keyword | Campo donde aparece |
|---------|---------------------|
| [keyword] | [post_title / campo X / ...] |

No incluyas delimitadores ``` en el archivo final.

---

## Validaciones

Antes de terminar, verifica:

### Estrategia
- ¿Se refleja el dolor del cliente?
- ¿Se entiende por qué elegir este servicio/contenido?
- ¿Meta title y meta description son únicos y no genéricos?
  Aplicar solo si esa pieza/superficie requiere metadatos; no exigirlos para un registro sin URL.

### Conversión
- ¿Cada campo tiene función?
- ¿Ayuda a tomar decisión?

### Calidad
- ¿Hay texto genérico?
- ¿Podría servir para cualquier negocio? → entonces está mal

### Coherencia
- ¿Encaja con el template?
- ¿Respeta el tono?
- ¿Los campos opcionales tienen fallback o estado vacío cuando lo necesitan?

### Neutralidad técnica
- No incluir tags `{acf_*}`, `{je_*}`, IDs de posts ni sintaxis específica de un builder.

---

## Al terminar

Presenta el resultado, datos pendientes y verificaciones. Si se pidió aplicar, relee IDs, estado, campos y contenido modificados sin alterar publicación fuera de alcance. No continúes fuera del lote solicitado.
