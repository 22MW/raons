# 22MW — Capa personal

Tu forma de trabajar encima de LMB: reglas, prompts y skills propias. El CORE de Kilo nunca toca esta carpeta.

`REGLAS.md`, los comandos y el recordatorio **se activan solos** en Claude y Codex. Las skills de `skills/` no: se instalan a mano cuando un proyecto las necesita (abajo). Esta carpeta se sustituirá por la guía 22MW.

---

## Skills

| Carpeta | Para qué |
|---|---|
| `skills/general/` (1) | Para todos los proyectos; se conectan solas. `screen-doc`: capturas de pantalla, solas o dentro de la documentación |
| `skills/crocoblocks/` (12) | Stack CrocoBlocks / CrocoBuilder. Punto de entrada: `crocoblocks-mcp-operator` (su `references/skill-map.md` dice qué skill usar en cada caso) |
| `skills/elementor/` (2) | `elementor-setup` (configuración inicial) y `elementor-dev` (desarrollo) |

**Skills solo tuyas:** en `skills/` de tu carpeta propia (`misha/skills/`, `NOMBRE/skills/`). Las conecta solas `scripts/lmb-skills.sh`, leyendo `capa-activa.md`. La de Misha lleva `admin-kit` (22MW Admin Kit), que ya no está en `skills/plugins/`.

**Dónde ponerlas:** en tus skills personales, fuera de cualquier proyecto. Así no tocan el CORE de Kilo y sirven en todos los proyectos.

| Herramienta | Carpeta |
|---|---|
| Claude | `~/.claude/skills/` |
| Codex | `~/.agents/skills/` |

```bash
cp -R "/Users/22mw/Local Sites/lmb/22mw/skills/crocoblocks/"* ~/.claude/skills/
cp -R "/Users/22mw/Local Sites/lmb/22mw/skills/crocoblocks/"* ~/.agents/skills/
```

Copia siempre la carpeta entera de cada skill, no solo el `SKILL.md`: varias llevan `references/`.

> No las copies a `.claude/skills/` ni a `.agents/skills/` del proyecto: esas carpetas las rehace `scripts/lmb-skills.sh`.

Reinicia Claude Code o Codex para que las carguen.

---

## Comandos, reglas y WordPress

| Archivo | Para qué |
|---|---|
| [REGLAS.md](REGLAS.md) | Tus reglas de trabajo. Mandan sobre LMB |
| [wordpress.md](wordpress.md) | Cómo trabajas WordPress por defecto (local + SFTP, estructura por MCP) |
| [comandos/](comandos/) | `/lmb-*`: sesión, cerrar, seguimiento, iniciar, actualizar, prompt, migrar, skill-nueva |
| [hooks/recordatorio.sh](hooks/recordatorio.sh) | Aviso automático para que Claude y Codex no olviden LMB |
| [plantillas/capa/](plantillas/capa/CAPA.md) | Carpeta propia de cada compañero (`NOMBRE/`, en la raíz): `CAPA.md` (sus reglas) y `PROMPT.md` (cómo organizarla). La copia `/22lmb-inicio`; la carga `capa-activa.md` |
| [guia/](guia/) | La guía 22MW: `plantilla.html`, `explicaciones.tsv` y `prompts.md`; `index.html` se genera |

## Cómo crece la guía

La guía ([guia/index.html](guia/index.html)) **no se edita a mano**: se cambian sus fuentes y se regenera con `python3 scripts/lmb-guia.py`. Tiene cinco partes; algo nuevo va en la que le toca:

- **Empezar:** qué es LMB y cómo se arranca (también los compañeros).
- **Día a día:** recorridos, prompts preparados, qué pasa solo y problemas frecuentes.
- **Reglas:** las tuyas ([REGLAS.md](REGLAS.md)) y las de LMB; salen solas de esos archivos.
- **Referencia:** roles, comandos, skills y scripts, en desplegables cerrados; salen solos de sus carpetas.
- **Novedades:** salen solas de los commits con «(22MW x.y)».

Para añadir: un **prompt**, en [guia/prompts.md](guia/prompts.md) (título, «Para qué:» y el prompt); la **explicación sencilla** de una skill o comando, una línea en [guia/explicaciones.tsv](guia/explicaciones.tsv); un **texto o sección fija**, en [guia/plantilla.html](guia/plantilla.html), usando sus clases y variables. Si algo no cabe en ninguna parte, se pregunta antes de crear otra.
