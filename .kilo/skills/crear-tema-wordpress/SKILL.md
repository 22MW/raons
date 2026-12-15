---
name: crear-tema-wordpress
description: Crear el contenedor de un tema PHP clásico únicamente cuando el stack aprobado lo exige explícitamente.
---

# Crear Tema WordPress

No aplica con Bricks, Elementor/Hello, Site Editor o tema existente salvo decisión explícita del stack. No convierte maquetas completas; eso corresponde a `implementar-templates-wordpress`.

## Inputs

- Decisión de tema PHP custom en `03-arquitectura/stack-proyecto.md`.
- Slug, nombre, text domain y autor.
- Autoridad de estilos y assets base, si aplican.
- Inventario de templates, si ya existe.
- Entorno, rollback y autorización.

## Gate

1. Confirmar que el stack exige tema clásico custom.
2. Inspeccionar `web/wp-content/themes/[slug]/`.
3. Si existe cabecera válida, no sobrescribir: corregir solo alcance autorizado.
4. Si el tema ya forma parte del alcance autorizado, crear la estructura mínima sin pedir otra confirmación; consultar solo una decisión nueva.

## Estructura mínima

```text
web/wp-content/themes/[slug]/
├── style.css
├── functions.php
├── index.php
├── header.php
├── footer.php
├── assets/
└── template-parts/
```

Crear archivos adicionales solo si el inventario los requiere. `style.css` lleva cabecera WordPress válida. `functions.php` se limita a setup, supports, menús, enqueue e includes de presentación.

## Reglas

- Lógica de negocio, CPTs, taxonomías, endpoints y automatizaciones internas de WordPress: plugin propio. La orquestación externa sigue la arquitectura y el stack validados; nunca vive en el tema.
- No duplicar plugins del stack ni hardcodear IDs.
- No introducir CSS fuera de la autoridad aprobada salvo mínimo técnico documentado.
- Copiar framework CSS solo en rutas que lo usan; en ruta directa no exigirlo.
- No crear archivos vacíos “por si acaso”.

## Verificación y output

Comprobar cabecera, carga del tema/assets, errores PHP y fallback `index.php`. Documentar estructura, autoridad de estilos, QA, rollback y pendientes. La activación queda cubierta si el alcance autorizado la incluye expresamente; en caso contrario se mantiene separada.
