---
name: gestion-git
description: Ejecutar operaciones Git del proyecto con staging selectivo, commits coherentes y rollback seguro cuando la tarea requiera control de versiones.
---

# Gestión de Git

Autoridad operativa única para Git en el Sistema LMB. No despliega ni modifica WordPress.

## Cuándo aplica

- Inicialización de un proyecto.
- Inspección de estado o historial.
- Preparación de commits, ramas, tags o worktrees.
- Rollback de cambios versionados.

Si el usuario excluye Git de una tarea, no ejecutar ningún comando Git.

## Entradas

- Operación solicitada y alcance de archivos.
- Contexto o hito al que pertenecen los cambios.
- Autorización explícita para operaciones mutantes cuando corresponda.

## Flujo obligatorio

1. Ejecutar `git status` al iniciar una operación Git. No convertirlo en requisito para una tarea que no usa Git.
2. Si no existe repositorio, inicializarlo solo cuando el usuario haya solicitado o autorizado versionado.
3. Si hay cambios previos, no mezclarlos: identificar owner y contexto; detener solo cuando puedan confundirse o sobrescribirse.
4. Antes de un commit, revisar `git diff --stat`, `git diff` y, si existe stage, `git diff --staged`.
5. Presentar archivos agrupados por contexto y propuesta de commit.
6. Crear el commit si ya fue solicitado o autorizado; de lo contrario presentar la propuesta y esperar.
7. Añadir rutas específicas; no usar `git add .` sin revisión exhaustiva.
8. Revisar el stage y crear el commit.
9. Informar hash, mensaje y estado final.

## Inicialización y `.gitignore`

Git versiona todo el proyecto útil. El `.gitignore` solo excluye:

```gitignore
.env
.env.*
*.key
*.pem
# Configuración local de Kilo solo si KILO_CONFIG la carga explícitamente.
.vscode/sftp.json
node_modules/
vendor/
*.log
.DS_Store
Thumbs.db
web/wp-content/uploads/
web/wp-content/cache/
web/wp-content/upgrade/
web/wp-content/backups*/
```

No excluir doctrina, agentes, skills, documentación, fases ni unidades propias. Sí excluir `.kilo/agent-manager.json`, `.kilo/worktrees/`, sesiones y estado local del gestor. Antes del baseline, inspeccionar ignorados y candidatos sensibles; nunca usar `git add -f` para incorporarlos. `kilo.local.jsonc` solo se considera configuración si `KILO_CONFIG` lo referencia.

## Commits

Formato:

```text
[tipo](contexto): descripción breve
```

Tipos: `init`, `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `deploy`.

- Un commit agrupa un solo contexto.
- No crear commits vacíos.
- No usar `--amend`, saltar hooks ni modificar configuración Git sin petición explícita.
- Si falta `user.name` o `user.email`, detener el commit; no configurar identidad global por cuenta propia.
- Antes de publicar, registrar commit asociado o justificar por qué no existe.

## Ramas, tags y worktrees

Usar `main` como estable y `feature/*` o `fix/*` para trabajo aislado cuando la estrategia del repositorio lo requiera. Los worktrees se usan para trabajo paralelo sin mezclar contextos. Crear, cambiar, fusionar o eliminar ramas/worktrees requiere alcance claro y revisión previa. Los tags `deploy/[fecha]-[entorno]` son opcionales y solo se crean tras un deploy verificado.

## Rollback

1. Preferir `git revert <commit>`: conserva historial y produce un commit reversible.
2. `git reset --soft` o `--mixed` solo con efecto entendido y autorización.
3. `git reset --hard`, `git clean`, force-push y operaciones destructivas requieren confirmación explícita específica.
4. Un rollback de archivos no revierte base de datos, uploads, opciones vivas ni recursos persistidos en builders; documentar esa cobertura.

## Prepublicación

Antes de cualquier publicación, inspeccionar estado, commit y manifiesto. Git no define qué se despliega y `git push` no es deploy salvo pipeline explícito validado. La autoridad del preflight es `validar-deploy` para unidades WordPress por archivos; para otro tipo de entrega (paquete, artefacto, servicio) se aplica el contrato de entrega pertinente (`implementar-incremento`), no el preflight `wp-content`.

## Output

- Operación realizada.
- Archivos incluidos y excluidos.
- Commit/rama/tag resultante, si aplica.
- Estado final y riesgos pendientes.
