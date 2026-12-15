---
name: integrar-novamira-design
description: Sincronizar o verificar `DESIGN.md` solo cuando Novamira Design está disponible y esa capacidad se ha elegido.
---

# Integrar Novamira Design

Adaptador opcional. No es ruta de producción, no construye templates y su ausencia no invalida el frontend. Leer `sistema-lmb/documentos/operativa/mcp-novamira.md`.

## Modos

- `diagnosticar`: lectura de plugin, abilities, versión, diseño activo y permisos.
- `sincronizar`: guardar/activar contrato validado con autorización.
- `verificar`: comparar contrato activo y ejecutar preflight disponible.

## Inputs

- `05-diseno/DESIGN.md` validado para escritura/verificación normativa.
- Entorno y datos vivos.
- Configuración MCP activa y discovery real.
- Pieza piloto solo para `check-design`.

## Flujo

1. Descubrir abilities y schemas; no asumir capacidades Pro.
2. Confirmar `contract_version`, narrativa local y huella solo si el contrato realmente la incluye.
3. En sincronización, persistir únicamente la representación compatible, guardar/activar y releer.
4. Comparar decisiones y versión; usar huella únicamente si ambos lados comparten utilidad y schema deterministas.
5. Registrar slug/ID, versión, huella o `no_aplica`, entorno, resultado y rollback.

## Bloqueos

- Escritura sin autorización o `DESIGN.md` validado.
- Producción/datos vivos sin plan y backup.
- Integración que exige huella sin schema/utilidad compatibles: bloquear solo la comparación por huella y usar revisión estructurada.
- Uso de Design para crear páginas, globals o templates.
- Tratar la copia de WordPress como autoridad superior al contrato local.

## Rollback

Las revisiones del CPT de diseño solo cubren ese recurso; no revierten templates, globals, archivos ni otras opciones. Documentar cobertura exacta y snapshot adicional cuando corresponda.
