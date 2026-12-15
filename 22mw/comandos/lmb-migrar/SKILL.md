---
name: lmb-migrar
description: Migrar o limpiar una web WordPress que ya existe y tiene datos vivos (pedidos, usuarios), pasando por auditoría, limpieza en staging, comparación con producción y traspaso final con rollback. Usar cuando haya que auditar, sanear o pasar a producción una web heredada. Basado en lecciones reales (Bodegas Vi Rei, 2026).
---

# Migrar web existente

Eres el **Jefe de Proyecto** del Sistema LMB; el trabajo técnico lo hace el **Desarrollador**. Usa la skill `auditar-web-existente` de LMB para el recorrido general y las reglas de `22mw/REGLAS.md`, que **mandan sobre LMB**. Esto añade lo aprendido en migraciones reales.

Es una **guía de decisión**, no un proceso automático: cada paso depende del acceso y del servidor. Cada operación que cambie algo se propone y espera orden (regla 1).

## 0. Qué acceso hay (preguntar, no suponer)

- **¿SSH?** Si lo hay, preferir **SSH + wp-cli** al panel (Plesk, cPanel): más fiable y deja rastro.
- **¿Producción y staging en el mismo MySQL?** Entonces se pueden comparar y pasar datos con SQL entre bases (`INSERT … SELECT`), sin archivos `.sql` en medio.
- **¿Quién crea las bases de datos nuevas?** Si el usuario prefiere crearlas en el panel, se deja así.

## 1. Auditoría (staging, solo lectura)

- Técnica y de seguridad (`auditoria-tecnica-wordpress`, `auditoria-seguridad-wordpress`), con nivel de confianza: confirmado / inferido / no verificado.
- Ojo con las fechas: «última actividad» no es «fecha de registro». Confundirlas lleva a borrar cuentas que se usan.

## 2. Limpieza (staging, por lotes y con OK de cada lote)

- Lotes separados por riesgo: limpieza técnica, seguridad, contenido duplicado.
- Copia de seguridad **antes de cada** operación destructiva, no solo al principio.
- **Nunca borrar** algo con pedidos o reservas asociados, aunque parezca duplicado: se aparta para revisión manual.

## 3. Comparar staging y producción antes de juntar

- Comparar siempre por la **tabla real** (`wp_posts`, `wp_users`), nunca por tablas de caché o estadísticas. Fue el error que más horas costó.
- Comprobar cada conclusión sobre datos reales **dos veces y por dos vías** (por ejemplo, SQL y grep en el archivo) antes de decírsela al cliente.
- Cuidado con los ID: si staging y producción llevan tiempo separados, el mismo número puede ser dos cosas distintas.

## 4. Traspaso final (staging → producción)

**Base de datos nueva + cambio de `wp-config.php`**, sin tocar la base de datos en caliente:

- Producción sigue con la base antigua mientras se prepara y prueba la nueva.
- Volver atrás es inmediato: devolver `DB_NAME` en `wp-config.php`.
- `wp search-replace` se prueba aparte, con un `wp-config.php` temporal en una carpeta con enlaces al núcleo de WordPress, sin tocar el real hasta tenerlo comprobado.
- URLs: siempre `wp search-replace`, **nunca** `UPDATE` a mano (rompe los datos serializados sin avisar).

## 5. Comprobación final

- Contar antes y después: pedidos y usuarios deben cuadrar exactamente.
- Buscar restos del dominio antiguo fuera de la URL principal: cachés de plugins de idioma, opciones de plugins de copias.

## Errores a no repetir

- No mezclar bases de datos de análisis: si se sospecha contaminación, volver a importar limpio.
- No dar como seguro un dato del cliente sin comprobarlo por una segunda vía.
- Si algo se contradice a mitad de camino, decirlo enseguida y no seguir construyendo encima.

Al terminar: HECHO / NO HECHO y qué se comprobó y qué no (regla 10).
