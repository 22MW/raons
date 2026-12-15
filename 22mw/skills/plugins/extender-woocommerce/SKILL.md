---
name: extender-woocommerce
description: Planificar cómo un plugin extiende WooCommerce usando sus APIs y hooks, sin recrear productos, pedidos, stock, checkout ni pagos. Usar cuando un cambio o plugin toca productos, carrito, checkout, pedidos, emails, cuenta, stock o pagos de WooCommerce. No implementa.
---

# Extender WooCommerce

Extensión WooCommerce segura, sin sistemas paralelos al core.

**Quién la ejecuta:** normalmente se encadena desde el plan acordado con el Jefe. La parte técnica la cierra el subagente `arquitecto`; la implementación va por `implementar-incremento` (LMB).

---

## Reglas

- No implementar sin plan y permiso.
- No recrear productos, pedidos, stock, checkout ni pagos.
- APIs WooCommerce antes que metadatos directos.
- No tocar pedidos, pagos o facturación sin advertir de staging y backup.
- No asumir WooCommerce activo sin verificar (`verificar-wordpress` (LMB)).

---

## Jerarquía

1. Funciones `wc_*`.
2. Clases oficiales: `WC_Product`, `WC_Order`, `WC_Customer`.
3. Hooks y filtros de WooCommerce.
4. REST API de WooCommerce, si aplica.
5. Código custom mínimo.

---

## Revisar

- WooCommerce activo y versión.
- Flujo afectado: producto, carrito, checkout, pedido, email, cuenta, stock o pago.
- Hooks existentes adecuados.
- Datos sensibles implicados.
- **Compatibilidad con HPOS** si afecta a pedidos.
- Caché, si afecta al frontend.
- Plugins WooCommerce relacionados.

---

## Prohibido

- Acceder directamente a `_price`, `_stock`, `_billing_*` si existe API.
- Crear un CPT alternativo para productos.
- Crear un sistema paralelo de pedidos.
- Modificar pagos sin plan claro.
- Guardar datos sin sanitizar o mostrarlos sin escapar.
- Acciones administrativas sin capability check.

---

## Output

```md
# Extensión WooCommerce
## Objetivo
## Flujo afectado
## APIs / hooks recomendados
## Datos implicados
## Seguridad
## Compatibilidad (HPOS, versiones)
## Riesgos
## Validación necesaria
## Archivos probables
```

---

## Frase guía

WooCommerce manda → API oficial → Hook correcto → Custom mínimo.
