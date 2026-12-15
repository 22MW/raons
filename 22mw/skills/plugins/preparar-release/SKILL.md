---
name: preparar-release
description: Preparar una versión distribuible de un plugin: versión estable, changelog, validaciones, ZIP limpio y limpieza de memoria posterior. Usar cuando el usuario pide release, versión, ZIP o publicación. No publica ni despliega sin permiso.
---

# Preparar Release

Salida segura del plugin. Incluye la ley de release del sistema.

**Quién la ejecuta:** la sesión principal. Cada paso con efecto (versión, tag, ZIP, push) lleva el OK explícito del usuario.

Deploy es otra cosa y va con `validar-deploy`.

---

## Ley de release

- Release no es deploy: release prepara una versión distribuible.
- Versionar, generar ZIP, tag, publicar o subir requiere permiso explícito.
- Un push a rama dev cuenta como autorización del bump dev asociado, salvo instrucción contraria.
- Si el usuario autoriza commit, push, tag o release, la limpieza de memoria posterior va incluida en la misma tarea salvo instrucción contraria.

---

## Antes de release

- Plugin objetivo, repo y rama confirmados.
- Cambios pendientes revisados.
- Versión actual, cabecera del plugin y constante si existe.
- `readme.txt` y `CHANGELOG.md` si existen.
- `_dev/contexto-activo.md`, `roadmap.md` y `decisiones.md` leídos si existen.
- **QA** ejecutado, confirmado por usuario o aceptado como riesgo pendiente (`validar-cambio`).
- **Seguridad** revisada si hay entradas, permisos, AJAX, REST, SQL o datos sensibles.

---

## Versionado

- Dev: `MAJOR.MINOR.PATCH.DEV`.
- Release estable: `MAJOR.MINOR.PATCH`, que consolida las entradas dev.
- Sincronizar cabecera, constante, changelog y `Stable tag` si existe.

---

## ZIP limpio

Solo los archivos necesarios del plugin. Se genera en `dist/` en la raíz del proyecto LMB (añádela a `.gitignore`). Los comandos se lanzan desde `web/wp-content/plugins/`.

Desde `app/public/wp-content/plugins/`:

```bash
zip -r "../../../dist/[slug]-[version].zip" "[slug]" \
  -x "[slug]/_dev/*" "[slug]/.git/*" "[slug]/.gitignore" "[slug]/.gitattributes" \
     "[slug]/node_modules/*" "[slug]/.env*" "[slug]/*.log" "[slug]/.DS_Store"
```

Comprobar el contenido antes de darlo por bueno:

```bash
unzip -l "../../../dist/[slug]-[version].zip" | grep -E "_dev/|\.git/|node_modules/|\.env|\.log$|\.DS_Store"
```

Tiene que salir vacío. Confirmar también que `languages/` va dentro si aplica.

---

## Producción

Si afecta a producción, pedidos, pagos, facturación, usuarios o datos sensibles: recomendar staging y backup, confirmar ventana de publicación y preparar rollback.

---

## Post-release

- Lo publicado pasa a `Hecho` o equivalente.
- Pendientes reales a `roadmap.md`.
- Cambios de versión a `CHANGELOG.md`/`readme.txt`.
- `contexto-activo.md` limpio, para que no contradiga el estado final.
- `visual.html` actualizado si cambia estado, QA o roadmap.

Antes de responder `HECHO`, `_dev/` debe reflejar el estado final real.

---

## Output

```md
# Release
## Plugin objetivo
## Estado Git
## Versión actual → objetivo
## Entradas dev consolidadas
## Validaciones (QA, seguridad, php -l, diff)
## ZIP generado y contenido verificado
## Riesgos
## Limpieza post-release
## Permiso necesario
```

---

## Frase guía

Versión clara → Validación → ZIP limpio → Publicación solo con permiso.
