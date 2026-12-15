---
name: capturar-urls-existentes
description: Inventaría y propone acciones sobre URLs cuando una web existente cambia navegación, contenido o SEO.
---

# Capturar URLs Existentes

Inventario funcional del contenido publicado de un sitio web existente. Puede ser WordPress o cualquier otra web; la captura por REST de WordPress, MCP o Abilities se usa solo cuando el sitio es WordPress.

Su salida es `00-proyecto/auditoria-web-existente/inventario-urls.csv` y, en escenario A, alimenta `02-estrategia/planificacion-urls.csv`. En escenario B, se usa cuando la intervención afecta navegación, contenido o SEO.

---

## Cuándo se ejecuta

- Modo "web existente" del Sistema LMB, escenario A (obligatorio) y escenario B (cuando afecta navegación, contenido o SEO).
- Previo a una transición de URLs.
- Previo a un rediseño que pueda afectar la indexación.

---

## Entradas selectivas

### Siempre

- URL del sitio.
- Un método de captura disponible: sitemap, REST de WordPress, MCP o declaración del usuario.

### Solo cuando aporten a la decisión

- `00-proyecto/inventario-activos-accesos.md`, para confirmar alcance y activos declarados.
- `01-consultoria/auditoria-negocio.md`, para valorar encaje con oferta y perfiles de cliente.
- `02-estrategia/keywords.csv` y `02-estrategia/planificacion-urls.csv`, si ya existen y la captura forma parte de una transición estratégica.
- `00-proyecto/auditoria-web-existente/auditoria-tecnica.md`, solo para dependencias o restricciones ya diagnosticadas.
- Search Console o Analytics, únicamente si están disponibles y autorizados.

No cargues fuentes opcionales que no cambien el inventario o la propuesta de acción.

---

## Captura de datos

### URLs y metadatos básicos

- URL canónica pública.
- Tipo funcional: Home, Page, Single:[Entidad], Archive:[Entidad], Single:Post, Archive:Post, Single:Producto, Archive:Producto, u otro.
- Título.
- Estado de publicación: `publicada`, `borrador`, `privada`, `protegida_contrasena`, `pendiente_revision`, `programada`, `no_aplica`.
- Indexabilidad conocida: `indexable`, `noindex`, `desconocida`.

### Información adicional cuando se pueda obtener

- Fecha de primera publicación.
- Fecha de última modificación.
- Autor (no se exporta el email).
- Conteo de medios adjuntos.
- Conteo de entradas hijas o enlaces internos (orientativo).

### Tráfico y posición

Solo si Search Console/Analytics están disponibles **y** el usuario autoriza su uso:

- Impresiones y clics en Search Console (rango reciente acordado).
- Páginas con mayor tráfico en Analytics.
- Posición media si está disponible.

**Restricción:** si Search Console/Analytics no están disponibles, no se infiere tráfico. El campo `trafico_conocido` queda vacío o `no_verificado`.

### Builder y template

Esta skill **no detecta builder, ni template, ni shortcodes en uso**. Esos datos son técnicos y pertenecen a `auditoria-tecnica-wordpress`. Si la captura detecta un builder en el HTML público, se anota como nota, no como diagnóstico.

---

## Decisión estratégica: columna `accion`

Posibles valores:

- `mantener` — la URL se conserva como está, sin cambios.
- `redisenar` — la URL se mantiene, pero su contenido o presentación se renueva.
- `fusionar` — el contenido de esta URL se consolida en otra. Requiere `url_destino` válida.
- `redirigir` — esta URL redirige a otra. Requiere `url_destino` válida y un mapa 301 verificable.
- `eliminar` — esta URL se retira. Implica redirección 301 si tenía tráfico o enlaces entrantes, salvo justificación explícita.
- `pendiente` — no hay datos suficientes para decidir; requiere validación del usuario.

Reglas:

- Toda acción `fusionar` o `redirigir` exige `url_destino` rellenada con una URL válida del propio sitio.
- `eliminar` sin redirección exige justificación y validación explícita del usuario.
- Cuando faltan datos de negocio, tráfico o dependencia técnica, se prefiere `pendiente` a una decisión automática.
- El inventario no es definitivo. Se entrega al usuario con la propuesta marcada; la versión final validada se usa como input de las fases LMB siguientes.

---

## Output: `00-proyecto/auditoria-web-existente/inventario-urls.csv`

```csv
url,tipo,titulo,estado,indexabilidad,trafico_conocido,accion,url_destino,notas
```

Notas de uso:

- Codificación UTF-8.
- Sin filas vacías al final.
- Primera fila con headers.
- `trafico_conocido` se deja vacío cuando no se puede evidenciar.
- `url_destino` se deja vacío salvo en `fusionar` o `redirigir`.
- `notas` se usa para observaciones puntuales (por ejemplo, "página con builder X, ver auditoría técnica").

---

## Proceso de ejecución

1. Detectar método de captura disponible.
2. Si hay MCP, preferir captura por abilities (Novamira, JetEngine) sobre REST manual.
3. Si no hay MCP, usar REST de WordPress autenticada o, en su defecto, sitemap + crawl HTTP público.
4. Contrastar con Search Console solo si está disponible y autorizado.
5. Cruzar con `auditoria-tecnica.md` solo cuando existan dependencias relevantes; se anotan, no se diagnostican.
6. Proponer `accion` usando la auditoría de negocio cuando exista; si falta contexto suficiente, usar `pendiente`.
7. Entregar al usuario con propuesta marcada. La versión validada sustituye a la propuesta.

---

## Lo que NO hace esta skill

- No modifica slugs, contenido, estados de publicación ni redirecciones.
- No elimina ni crea páginas.
- No detecta builder, template ni shortcode (eso es de la auditoría técnica).
- No redacta nuevos contenidos.
- No decide por sí misma qué URLs se fusionan o redirigen: lo valida con el usuario.
- No consulta Search Console ni Analytics sin autorización.
