---
name: keywords
description: Propone keywords e intenciones cuando existe contexto de negocio suficiente y el SEO orgánico aporta valor.
---

# Propuesta de Keywords

## Entradas selectivas

- `01-consultoria/auditoria-negocio.md` o contexto equivalente suficientemente confirmado.
- `tools/google-suggest.js`: solo después de definir las semillas y únicamente si existe.
- `02-estrategia/keywords-suggest.csv`: solo si la herramienta lo genera.

No leas planificación de URLs ni artefactos de fases posteriores.

## Proceso

Generas keywords combinando dos fuentes:

1. **Criterio estratégico propio**
2. **Sugerencias reales de Google Suggest**, si existe herramienta disponible

La fuente principal sigue siendo la auditoría de negocio.

Google Suggest no decide la estrategia. Solo aporta lenguaje real del usuario.

---

## Proceso

1. Extrae de la auditoría validada la oferta, los perfiles de cliente, la localización, la situación y el problema de cada perfil, lo que quieren conseguir, el objetivo del proyecto y las dudas frecuentes.

2. Genera una primera propuesta lógica de keywords basándote en:
   - servicios/productos del negocio
   - perfiles de audiencia
   - ubicación geográfica
   - problemas y motivaciones de los clientes
   - preguntas frecuentes del sector
   - intención de búsqueda probable

3. Extrae entre 4 y 5 keywords semilla principales.

Las semillas deben representar:
   - servicio/producto principal
   - variante local si aplica
   - categoría, disciplina o especialidad principal
   - segmento importante si aparece en la auditoría
   - problema principal que busca resolver el cliente

4. Si se va a ejecutar la utilidad, guarda las semillas en:

`02-estrategia/keywords-semilla.json`

Formato:

{
  "seeds": [
    "keyword semilla 1",
    "keyword semilla 2",
    "keyword semilla 3"
  ]
}

5. Si existe `tools/google-suggest.js`, ejecútalo desde terminal usando esas semillas:

node tools/google-suggest.js "semilla 1" "semilla 2" "semilla 3"

6. Si se genera `02-estrategia/keywords-suggest.csv`, léelo.

7. Fusiona:
   - keywords estratégicas deducidas por lógica
   - keywords reales de Google Suggest

8. No uses todas las sugerencias automáticamente.

Descarta sugerencias que:
   - no encajan con el negocio
   - atraen mal cliente
   - pertenecen a productos/servicios que no se ofrecen
   - son de otra ubicación
   - son demasiado genéricas
   - tienen intención equivocada
   - apuntan claramente a ecommerce si el negocio vende servicios
   - duplican otra keyword sin aportar matiz
   - pueden canibalizar una URL principal

9. Agrupa internamente por intención y tema para evitar duplicidades y canibalización. En el CSV final registra intención, prioridad y notas estratégicas con el schema establecido.

10. Genera `02-estrategia/keywords.csv`

---

## Si Google Suggest no está disponible

Si no existe `tools/google-suggest.js`, si falla la ejecución o si no se genera `keywords-suggest.csv`:

- continúa con la propuesta estratégica lógica
- deja constancia en el resumen final
- no bloquees la fase

**Importante:** Las keywords sirven para determinar qué TIPOS de URLs y templates se necesitan en la web, no para listar todas las URLs individuales. Para tiendas con muchos productos, usa placeholders (ej: `[producto] [ciudad]`).

**Límite:** Máximo 100 keywords por proyecto.

---

## Output: `02-estrategia/keywords.csv`

**Formato CSV exacto (estas columnas, en este orden):**

```csv
keyword,intencion,volumen,competencia,prioridad,notas
[servicio principal] [ciudad],transaccional,,,1,búsqueda principal local
[variante servicio] [ciudad],transaccional,,,1,variante principal
[servicio específico],transaccional,,,2,servicio concreto
[pregunta frecuente del sector],informacional,,,3,intención genérica - blog
[tema relacionado],informacional,,,3,contenido blog
[producto principal],transaccional,,,2,producto
```

**Columnas:**

| Columna | Descripción | Valores |
|---------|-------------|---------|
| `keyword` | La keyword exacta | texto |
| `intencion` | Intención de búsqueda | `transaccional` / `informacional` / `navegacional` |
| `volumen` | Volumen de búsqueda | vacío (lo rellena el usuario si tiene datos) |
| `competencia` | Nivel de competencia | vacío (lo rellena el usuario si tiene datos) |
| `prioridad` | Prioridad para el proyecto | `1` (alta) / `2` (media) / `3` (baja) |
| `notas` | Observaciones | texto libre |

---

## Al terminar

Resume:
- Número de keywords generadas
- Distribución por intención (X transaccionales, Y informacionales)
- Categorías principales

No trates las keywords como aprobación automática de URLs. Si el encargo incluye ambas piezas, puedes continuar con `planificacion-urls` usando el CSV como propuesta y pedir decisión intermedia solo cuando una selección dudosa cambie la estructura.
