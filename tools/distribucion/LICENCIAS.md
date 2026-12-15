# Licencias de los recursos externos (vendor)

El conocimiento de diseño externo se conserva inmutable en `vendor/design-skills/` y se lee solo mediante los adaptadores LMB. No se modifica ni se instala automáticamente. Cada recurso incluye su licencia y su procedencia fijada por commit (ver `sources.json` y `upstreams.lock.json`).

| Recurso | Licencia | Copyright | Requisito al redistribuir |
|---|---|---|---|
| `taste-skill` | MIT | 2026 Leonxlnx | Incluir aviso de copyright y permiso |
| `emil` | MIT | 2026 Emil Kowalski | Incluir aviso de copyright y permiso |
| `impeccable` | Apache-2.0 | 2025 Paul Bakaus | Incluir LICENSE y NOTICE; conservar avisos de autoría |

`impeccable` incluye un `NOTICE.md` que declara contenido derivado de `platform-design-skills` (ehmo, MIT) para `skill/reference/ios.md` y `skill/reference/android.md`; esa atribución se conserva.

Las tres licencias son permisivas (MIT / Apache-2.0), sin obligaciones copyleft. Redistribuir el paquete requiere mantener estos archivos de licencia y avisos junto a los recursos; ya se incluyen en el paquete al empaquetar `vendor/`.

Esta revisión es informativa, no asesoría legal. Antes de una distribución pública conviene una revisión legal definitiva de los términos y de los compromisos con compradores.
