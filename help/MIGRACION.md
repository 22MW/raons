# 22LMB en Claude y Codex — Cómo está montado

Referencia para mantener las capas de Claude y Codex. Para instalar el sistema en un proyecto: `INSTALAR.md`. Para comprobar que funciona: `PRUEBA.md`.

---

## Idea

El sistema es **uno solo: el CORE de Kilo**. Claude y Codex no tienen copias: lo leen a través de capas finas que solo añaden lo propio de cada herramienta.

```
AGENTS.md                 doctrina común (Kilo)            ┐
sistema-lmb/              metodología y referencias        │
.kilo/agents/             6 roles                          │ CORE Kilo
.kilo/skills/             69 skills                        │ (solo lectura)
.kilo/command/            5 comandos /lmb-*                │
vendor/  tools/  guia/    originales, utilidades y guía    │
kilo.example.jsonc        MCP de ejemplo para Kilo         │
MANIFIESTO-PAQUETE.json   versión y huellas del CORE       ┘

CLAUDE.md                 capa Claude                      ┐
.claude/agents/           arquitecto, desarrollador
.claude/skills/           accesos a skills y comandos (*)  │ Claude
.claude/hooks/guardian-deploy.py                           │
.claude/hooks/modelo-subagente.py   modelo y skill al delegar │
.claude/hooks/punto-control.py      aviso de punto de control │
.claude/hooks/sin_parar.py          permisos que duran y sin parar │
.claude/settings.json     protección del CORE + hooks      │
.mcp.example.json         MCP de Claude                    ┘

22mw/REGLAS.md            tus reglas (mandan sobre LMB)    ┐
22mw/comandos/            comandos /lmb-* (son skills)     │
22mw/hooks/recordatorio.sh  aviso «estás en LMB»           │ 22MW
22mw/wordpress.md         forma de trabajar en WordPress   │ (capa personal)
22mw/modelos.json         modelos por defecto al delegar   │
22mw/skills/plugins/      pack de plugins (10, conectado)  │
22mw/skills/general/      skills generales (1, conectado)  │
22mw/skills/              CrocoBlocks y Elementor (sin conectar) │
22mw/plantillas/capa/     carpeta de cada compañero        │
22mw/guia/                guía para humanos (se genera)    ┘

AGENTS.override.md        capa Codex (Codex lo lee en lugar de AGENTS.md) ┐
.codex/agents/            arquitecto, desarrollador                       │ Codex
.codex/hooks.json         recordatorio «estás en LMB»                     │
.agents/skills/           accesos a skills y comandos (*)                 ┘

.env.example              plantilla de datos reales        ┐
scripts/lmb-env.py        carga .env.local en las tres     │ Datos
scripts/README-lmb-env.md                                  ┘
```

(*) Carpetas de accesos a `.kilo/skills/`, `22mw/comandos/` y `skills-proyecto/`. Las rehace `scripts/lmb-skills.sh`; nunca se editan a mano. La guía la genera `scripts/lmb-guia.py`.

---

## Reparto de roles

Los subagentes de Claude y Codex **no pueden hablar con el usuario**. Eso decide el reparto:

| Rol | Dónde | Por qué |
|---|---|---|
| Jefe de Proyecto | Sesión principal | Es la única que habla con el usuario |
| Estratega, Creativo, Redactor | Sesión principal, leyendo `.kilo/agents/[rol].md` | Necesitan diálogo |
| Arquitecto, Desarrollador | Subagentes, que leen su rol de `.kilo/agents/` | Encargo cerrado: resuelven, aplican, verifican y devuelven |

Si a un subagente le falta información, para y la devuelve como bloqueo. La sesión principal pregunta y continúa la **misma** sesión del subagente, salvo en `revisar-fidelidad-visual`, que se hace siempre en una sesión nueva.

---

## Lo que añade la capa

Está en `CLAUDE.md` y `AGENTS.override.md`, y manda sobre el CORE si hay contradicción:

- **Equivalencias con Kilo:** `task` es `Agent`/`SendMessage` en Claude y `spawn_agent`/`send_input` en Codex. No hay board de Swarm ni delegación anidada.
- **Una pregunta no es una autorización.**
- **Diagnóstico antes de cambiar:** evidencia antes de tocar nada; nada de intentos «a ver si funciona».
- **Un paso cada vez:** respuestas cortas; los resúmenes y planes, en archivo.
- **CORE en solo lectura.**
- **Git opcional:** el proyecto no se conecta por git a `lmb`, y su repositorio, si existe, es de la web.
- **Deploy:** solo unidades exactas de `web/`, tras `validar-deploy`.

---

## Datos y credenciales

| Archivo | ¿Se versiona? | Contenido |
|---|---|---|
| `.env.example` | Sí | Nombres de los datos, con un ejemplo ficticio |
| `.env.local` | Nunca | Datos reales del proyecto: dominio, SSH, FTP, WordPress, MCP |
| `.mcp.example.json` | Sí | Plantilla de MCP, con los datos como `${LMB_...}` |
| `.mcp.json` / `.codex/config.toml` | Nunca | Los genera `lmb-env.py claude` / `codex` con los datos ya puestos; solo los MCP con todos sus datos |
| `.claude/settings.local.json` | Nunca | `lmb-env.py claude` copia ahí los datos como variables |
| `kilo.local.jsonc` | Nunca | MCP de Kilo, con los datos como `{env:LMB_...}` |

La cabecera `Basic` de WordPress no se guarda: el script la calcula con `LMB_WP_USUARIO` + `LMB_WP_APP_PASSWORD`. `lmb-env.py check-wp` comprueba el acceso real.

---

## Protecciones

- **`permissions.deny` en `.claude/settings.json`:** Claude no puede escribir ni editar el CORE.
- **`modelo-subagente.py`:** bloquea lanzar `arquitecto` o `desarrollador` sin `model` o sin skill LMB nombrada en el encargo (regla 15): entre comillas invertidas (`` `crear-framework-ui` ``) o justo después de «skill», o con «sin skill: motivo». Una skill suelta no cuenta, porque algunas son palabras corrientes. Apunta modelo y skills de cada lanzamiento en `$TMPDIR/lmb-subagentes.log`. Modelos por defecto en `22mw/modelos.json`; cada proyecto los cambia en `00-proyecto/modelos.json` (que la actualización no toca), con `preguntar: false` para no preguntar. En Codex no hay hook: lo cubre `AGENTS.override.md`.
- **`punto-control.py`:** después de que vuelva el `arquitecto` o el `desarrollador`, de un `git commit`, `push` o `init`, o de una subida al servidor, recuerda a Claude que ponga al día el estado y los pendientes (regla 10). No escribe nada: solo avisa. Solo actúa si el proyecto tiene `estado-proyecto.md`. En Codex no hay hook: queda la regla y el recordatorio.
- **`guardian-deploy.py`:** al subir archivos de verdad (`rsync`, `scp`, `sftp`, `lftp`, `ftp`, `curl -T`) bloquea un origen en la raíz o fuera de `web/`, credenciales, `.git` (también una carpeta que lo tenga y no lo excluya) y carpetas internas (`.claude`, `.kilo`, `.vscode`, `node_modules`). Si la subida lleva `_dev` (memoria de plugins), **pregunta**. Los `wp` que cambian WordPress (también por SSH) piden permiso con la ventana de Claude. Git no se ve afectado. Cada proyecto lo ajusta en `00-proyecto/guardian.json` (que la actualización no toca): `{"_dev": "preguntar|bloquear|permitir", "wpcli": "preguntar|no", "web": "web"}`. `web` dice dónde está la web si no es `web/` (por ejemplo, `"app/public"` en un sitio de Local como el taller de plugins). En Codex no hay este hook.
- **`sin_parar.py`:** lee `temp/permisos.json` (permisos que duran, regla 1) y `temp/sin-parar.json` (modo sin parar, `/22lmb-sesion-sin-parar`), con un máximo de 7 días. Con un permiso vigente, `git-orden.py` no pregunta por commit y push, `guardian-deploy.py` por los `wp` que cambian WordPress y `jefe-codigo.py` por el código del Jefe; las protecciones de subidas no cambian. El recordatorio de cada mensaje enseña lo vigente. Sin esos archivos, o caducados, todo como siempre. En Codex solo llega el recordatorio.

---

## Actualizar el CORE

Procedimiento completo (versión nueva, proyecto ya migrado y proyecto antiguo): `ACTUALIZACIONES.md`. Resumen para una versión nueva de Kilo:

1. En `lmb`, sustituye `sistema-lmb/`, `.kilo/`, `vendor/`, `tools/`, `guia/`, `AGENTS.md`, `kilo.example.jsonc` y `MANIFIESTO-PAQUETE.json` por los de la versión nueva (`scripts/actualizar-lmb.sh --core-kilo`). No se edita nada a mano.
2. `git diff --stat` para ver qué cambió. Revisa si algo afecta a las capas: un rol nuevo, una skill renombrada o herramientas nuevas de Kilo que necesiten equivalencia.
3. Ajusta solo las capas si hace falta.
4. Pasa `PRUEBA.md` y haz el commit en `main`.
5. En cada proyecto, `scripts/actualizar-lmb.sh`: con base registrada aplica el CORE por huellas; sin base lo copia y registra la base.

---

## Límites conocidos

- **La protección no cubre la terminal.** `deny` bloquea Write y Edit sobre el CORE, pero un comando de shell podría escribir ahí.
- **El guardián no entiende los scripts de `sftp`/`lftp`.** En esos programas solo detecta la raíz (`.`, `*`) y las credenciales. La revisión completa del manifiesto queda en `validar-deploy`.
- **La memoria de Claude va por carpeta.** Lo guardado en la memoria de `lmb` no llega a otros proyectos. Lo que deba valer siempre va en `22mw/REGLAS.md`, que Claude y Codex cargan en todos.
- **Los enlaces de skills** se rompen si se copian mal (como alias o carpeta vacía). Si pasa, `scripts/lmb-skills.sh CARPETA` los rehace.
- **Hooks de Codex:** hay que aprobarlos una vez en cada proyecto con `/hooks`. Hasta entonces no sale el recordatorio.

---

## Pendiente

- **22MW en PluginSystem** (decidido 2026-12-03, opción A): `plugins` sigue con su propio sistema, 22MW-PluginSystem; LMB no se instala encima porque chocan `CLAUDE.md`, `AGENTS.md`, `.claude/`, `.kilo/` y `scripts/`. Lo bueno de 22MW (reglas, `/22lmb-prompt`, recordatorio) se lleva también allí. A estudiar: poner las reglas a nivel de usuario para que valgan en los dos.
- **Actualizar el proyecto `22mw` de verdad** con `scripts/actualizar-lmb.sh` (probado en `22mw_copia` el 2026-12-03). Después, borrar `22mw_copia`.
