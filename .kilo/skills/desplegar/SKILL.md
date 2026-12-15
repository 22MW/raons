---
name: desplegar
description: Publicar un manifiesto ya validado de una unidad propia WordPress y verificar el resultado remoto.
---

# Desplegar

Ejecuta una publicación de archivos de una unidad propia WordPress validada por `validar-deploy`. No configura el canal ni valida un manifiesto nuevo.

## Aplicabilidad

Este deploy cubre unidades WordPress por archivos. Distribuir un paquete de aplicación, publicar un artefacto CLI o activar un servicio es una entrega distinta: se ejecuta con `implementar-incremento` y su contrato de destino/verificación/rollback, no reutilizando los métodos SFTP/`wp-content` de esta skill.

## Prerrequisitos bloqueantes

- Resultado vigente `VALIDO` o `VALIDO_CON_ADVERTENCIAS` de `validar-deploy`.
- Mismo método, entorno, unidad local, unidad remota y manifiesto.
- Autorización para ejecutar el manifiesto y destino exactos; no pedir otra confirmación si esa publicación concreta ya fue autorizada.
- Credenciales en configuración local no versionada.
- Backup/rollback exigidos por el preflight disponibles.

Si cualquier dato cambió, repetir `validar-deploy`.

## Métodos permitidos

- SFTP, FTPS o FTP configurado y verificado.
- `rsync` limitado a la unidad exacta; sin `--delete` por defecto.
- CI/CD que construya y publique un artefacto compuesto exclusivamente por el manifiesto validado.
- Subida manual controlada del mismo manifiesto.

Actualizar la copia completa del repositorio en el servidor no es un método de deploy permitido. Un pipeline solo puede publicar un artefacto compuesto por el manifiesto validado.

## Ejecución

1. Capturar estado remoto suficiente para rollback cuando aplique.
2. Publicar únicamente las entradas del manifiesto validado.
3. No ampliar globs, contexto, exclusiones ni política de borrado durante la ejecución.
4. Registrar archivos enviados, omitidos y errores.
5. Verificar ruta remota, presencia/huella de una muestra representativa y que no se creó una carpeta contenedora adicional.
6. Ejecutar smoke test proporcional: WordPress responde, recurso afectado carga y no aparecen errores evidentes.
7. Si falla, detener el lote; no reintentar con un origen más amplio.

## Rollback

- Restaurar snapshot o versión previa de la misma unidad.
- Cuando corresponda, crear un `git revert`, repetir `validar-deploy` y publicar el manifiesto revertido.
- No afirmar que el rollback de archivos restaura DB, uploads, opciones o recursos persistidos en WordPress.

## Post-deploy

Actualizar `estado-proyecto.md` directamente como checkpoint de publicación con fecha, entorno, unidad, manifiesto, método, referencia versionada si existe, resultado y rollback. Un tag Git es opcional y solo se crea si está incluido en el alcance Git.

## Output

- `exitoso`, `parcial` o `fallido`.
- Unidad y manifiesto realmente publicados.
- Método y destino.
- Verificaciones realizadas.
- Errores, rollback ejecutado y riesgos pendientes.
