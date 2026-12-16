# Decisiones archivadas · Raons

> **Histórico · 2026-12-15 · No sustituye a nada.** Decisiones que ya no valen, en el mismo bloque que tenían en [decisiones.md](decisiones.md), con la fecha y el motivo del cambio.

## Proyecto y método

- 2026-12-15 · D02 (versión anterior) · «Los documentos LMB lo citan; no lo copian ni lo rehacen». Cambiada el 2026-12-15 para alinearla con D10: la información del paquete se pasa a los documentos LMB.
- 2026-12-15 · D03 (versión anterior) · «Sin auditoría de negocio y sin crear ni reescribir textos». Cambiada el 2026-12-15: Misha pide seguir todos los pasos LMB (D10); la auditoría se hace con el material del paquete.

## URLs y SEO

- 2026-12-15 · D06 (versión anterior) · «Solo SEO técnico, sin estudio de palabras clave». Cambiada el 2026-12-15: Misha pide seguir todos los pasos LMB (D10); se hace una primera versión de palabras clave sacada del material.

## Diseño

- 2026-12-15 · H03 (versión anterior) · Un solo hover en toda la web, definido una vez en el framework: el icono invierte fondo y dibujo; si el resultado coincide con el fondo de la zona, va sin relleno, con borde y dibujo del color contrario. En un botón con texto e icono solo cambia el icono; un botón sin icono se invierte él mismo; los enlaces de texto se subrayan. La agencia no diseñó el hover; esta regla sustituye su propuesta provisional. Ampliada el 2026-12-16 con H04 (pestañas e índices como el activo, sin subrayado) en la revisión del diseño de Misha.
- 2026-12-15 · F01 (versión anterior) · «Espaciado entre letras de `tokens.css`, en px». Cambiada el 2026-12-15: la documentación de la agencia y las capturas lo dan en porcentaje; `tokens.css` lo extrajo en px por error.
- 2026-12-16 · A22 · El Artículo lleva el bloque final con categoría y compartir (LinkedIn, X, Copiar enllaç), nodo `658:5205`. **Archivada 2026-12-16:** era inventada; el nodo está en las capas pero el Figma no lo pinta y compartir solo va al lado (A72).

## Contenido

- 2026-12-15 · F09 (versión anterior) · «Equipo: solo LinkedIn como enlace, sin la flecha ↗ del Figma». Cambiada el 2026-12-15 por F09b: Misha quiere la flecha como en el Figma.

## Técnica

- 2026-12-15 · A13 · Orden manual: orden nativo en Monogràfic y Document; campo `ordre` en Grup de documents. **Archivada 2026-12-16:** el campo `ordre` de Grup de documents pasa a arrastre (A71).
- Paquete §3 · «Tema a medida con plantillas PHP ligeras, sin maquetador visual». **Archivada 2026-12-16:** pasa a GeneratePress padre + hijo `raons` (A64); se mantiene sin maquetador.

## Panel de administración

- 2026-12-16 · A57 (versión anterior) · «Los archivos de la documentación van fuera de la carpeta pública de la web». Cambiada el 2026-12-16 por A62: van en `doc/` de `raons-functions`, cerrada por URL, porque el deploy solo publica `web/`.
