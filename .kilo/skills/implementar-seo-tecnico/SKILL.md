---
name: implementar-seo-tecnico
description: Implementar en WordPress una estrategia SEO/GEO validada sin duplicar el plugin SEO del stack.
---

# Implementar SEO Técnico y GEO

## Inputs obligatorios

- Secciones aplicables de `03-arquitectura/seo-tecnico.md`, validado.
- Tipos/campos afectados de arquitectura.
- Stack y estado real del plugin SEO.
- Backend requerido operativo, entorno, rollback y autorización.

Leer `sistema-lmb/documentos/seo-tecnico-geo.md` solo para el bloque implementado. Sin estrategia validada, bloquear o exigir excepción explícita con supuestos y riesgos.

## Jerarquía

1. Funcionalidad nativa del plugin SEO activo.
2. Hooks/filtros públicos de ese plugin.
3. WordPress core.
4. Complemento en plugin propio.

No crear sistemas paralelos ni usar APIs no verificadas.

## Implementación selectiva

- Metadatos/canonical/OG/Twitter: configurar o filtrar plugin SEO; sin plugin, usar APIs core y salida escapada desde plugin propio.
- JSON-LD: mapear por tipo de URL con datos reales; no duplicar schemas existentes ni inventar reviews, ratings, precios o entidades.
- `robots.txt`: filtro `robots_txt` salvo requisito de hosting; aplicar exactamente la política de bots IA validada y sitemap real.
- Sitemap: plugin SEO o `/wp-sitemap.xml`; aplicar solo exclusiones documentadas.
- `llms.txt`: únicamente si la estrategia lo exige; servir desde plugin propio mediante endpoint/rewrite, no como archivo directo bajo `web/`.
- Redirecciones: solo mapa validado y lote autorizado; preferir plugin existente, después plugin propio. No editar servidor desde esta skill.

Todo custom reside en `[cliente]-functions/includes/seo/`. Sanitizar entradas, escapar salidas y usar `wp_json_encode()` para JSON-LD.

## QA

Verificar una muestra por tipo de URL: title, description, canonical, social, schema válido/no duplicado, robots, sitemap y `llms.txt` si aplica. Para redirecciones: sin bucles/cadenas innecesarias, destino final válido, canonical/sitemap coherentes y query strings solo cuando estén definidas.

## Output

- Archivos/configuración realmente afectados.
- `06-implementacion/frontend/seo-tecnico.md` con reparto plugin/custom, política aplicada, pruebas, rollback y pendientes editoriales.
- Resumen en setup/estado solo si cambia un hito.

No redactar copy SEO definitivo ni publicar automáticamente.
