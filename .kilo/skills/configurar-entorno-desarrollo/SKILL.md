---
name: configurar-entorno-desarrollo
description: Crear las unidades locales `web/` que el stack y la funcionalidad justifican, sin estructuras vacías.
---

# Configurar Entorno de Desarrollo

Constructor local de bajo nivel de unidades `web/` WordPress. No instala WordPress, no conecta MCP, no sincroniza y no publica. No es el setup general de un runtime: un entorno de aplicación, CLI o servicio usa `preparar-entorno-proyecto`.

## Inputs obligatorios

- Nombre y slug del proyecto/cliente.
- Stack aprobado solo para decidir si existe una unidad propia adicional.
- Alcance autorizado de creación local.

Leer `sistema-lmb/documentos/operativa/entorno-wordpress.md` solo en las secciones de `web/` y unidades propias.

## Proceso

1. Inspeccionar rutas existentes; no sobrescribir ni duplicar trabajo parcial.
2. Crear solo las unidades requeridas. La estructura siguiente es un ejemplo cuando existe lógica custom permanente:

```text
web/wp-content/
├── themes/.gitkeep
└── plugins/[cliente]-functions/
    ├── [cliente]-functions.php
    └── includes/
        ├── hooks.php
        └── helpers.php
```

3. El plugin principal incluye cabecera válida, guard `ABSPATH`, constantes con prefijo del proyecto y `require_once` de includes existentes.
4. Crear `hooks.php`, `helpers.php` u otros includes únicamente cuando ya tengan responsabilidad y contenido real; el plugin principal puede empezar sin ellos.
5. Crear o ajustar `.gitignore` directamente si forma parte del alcance; usar `gestion-git` solo para operaciones Git.
6. Documentar lo creado en `06-implementacion/setup-proyecto.md`.

## Reglas

- `web/` es contenedor de unidades desplegables, no WordPress local operativo.
- La lógica de negocio reside en el plugin propio; el tema solo presentación.
- No copiar core, uploads, plugins/temas de terceros ni credenciales.
- No crear tema custom salvo stack aprobado y uso de `crear-tema-wordpress`.
- No ejecutar commit automáticamente; usar `gestion-git` cuando el usuario solicite o autorice una operación Git.

## Output

- Rutas creadas/modificadas.
- Unidades propias identificadas.
- Estado de `web/` y plugin base.
- Limitación explícita: WordPress/PHP/DB no verificados.
- Siguiente capacidad técnica aplicable.
