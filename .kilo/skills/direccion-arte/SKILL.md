---
name: direccion-arte
description: Fijar criterio visual y Motion Intent opcional desde identidad, negocio, estructura y contenido suficientes.
---

# Direccion de Arte

## Proposito

Convertir fundamentos validados en decisiones visuales ejecutables, para el medio que exista. No analiza referencias de inspiracion, no genera `DESIGN.md`, CSS, HTML ni implementacion, y no decide mecanicas, reglas de juego o formato de sesion.

## Aplicabilidad Y Medio

- Web: decisiones sobre pantallas/templates, con URL, viewport y responsive.
- Nativo o juego: jerarquia, lenguaje visual, identidad, atmosfera, recursos y presentacion narrativa; los campos URL/template/viewport/CSS se omiten. La verificacion usa el renderer real (`implementar-incremento`).
- Sin capa visual: no se ejecuta.

## Orden e inputs

Se ejecuta antes de `analisis-visual-referencias`; por tanto, nunca consume `05-diseno/referencias-visuales/analisis-visual.md`.

Inputs habituales:

- identidad o restricciones de marca confirmadas;
- fuente de marca vigente o `05-diseno/marca.md` si se uso `crear-marca`, por referencia: no duplicar naming ni convertir un logo propuesto en identidad aprobada;
- contexto de producto o negocio suficiente;
- en web: tipos de URL y wireframes relevantes; en otro medio: superficies, pantallas o escenas y su recorrido de uso suficientemente definidos.

Inputs condicionales:

- piezas existentes de `04-contenidos/`; si faltan, marcar copy provisional
- restricciones del plan de intervencion en modo web existente

Si falta un dato que afecta una decisión visual, marcarlo como provisional. Solo un conflicto material o la ausencia de estructura/contenido suficiente bloquea el cierre.

## Output

`05-diseno/direccion-arte.md`

Debe contener decisiones, consecuencias y limites, no catalogos de estilos ni ejemplos genericos.

```markdown
# Direccion de arte - [Proyecto]

## 1. Tesis visual
[2-3 frases sobre caracter, sensacion dominante y diferenciacion]

## 2. Ejes
| Eje | Decision | Intensidad | Consecuencia visible |
|---|---|---|---|
| Expresividad | sobria / equilibrada / expresiva | [grado] | [efecto] |
| Densidad | espaciosa / equilibrada / densa | [grado] | [efecto] |
| Composicion | geometrica / organica / hibrida | [grado] | [efecto] |
| Limpieza | pristine / controlada / imperfecta / brutal | [grado] | [efecto] |
| Riesgo | conservador / equilibrado / expresivo / experimental | [grado] | [efecto] |

## 3. Lenguaje material
| Aspecto | Decision | Aplicacion | Limite |
|---|---|---|---|
| Materialidad y textura | | | |
| Fotografia o ilustracion | | | |
| Superficies y profundidad | | | |
| Forma, borde y radio | | | |

## 4. Color y tipografia
- Roles semanticos de color y usos prohibidos
- Rol, contraste y jerarquia tipografica
- Reglas de legibilidad y accesibilidad

## 5. Layout y ritmo
- Contenedores y limites de lectura
- Ritmo vertical y densidad por contexto
- Asimetrias o rupturas permitidas
- Comportamiento responsive, sin fijar tecnologia

## 6. Componentes clave
| Componente o patron | Comportamiento visual | Diferenciador | No hacer |
|---|---|---|---|

## 7. Recursos distintivos
- Uno o pocos recursos firma que sostienen la personalidad, con consecuencia visible. No cumplir una cuota de decoracion.

## 8. Riesgos y defaults rechazados
- Solo decisiones concretas que volverian generico o incoherente ESTE proyecto y por que. Son criterios de deteccion tras renderizar, no una lista universal de prohibiciones.

## 9. Notas por template
| Template | Modo funcional derivado | Primer viewport / decision diferencial |
|---|---|---|

## 10. Motion Intent
[Incluir solo cuando cumpla la condicion de activacion]
```

## Valores fluidos

Cuando una longitud deba escalar con viewport, expresar rango y comportamiento fluido con `clamp()`. Reservar breakpoints para cambios estructurales. Duraciones y easing se definen como tokens temporales, no con unidades de viewport.

La direccion de arte decide el comportamiento esperado; el contrato y el framework formalizan valores y tokens. No imponer fluidez a todo control: una superficie OPERATE puede necesitar escala estable en rem. Declarar densidad, grado de variacion, ritmo, geometria, imagen, jerarquia e interaccion global en terminos operativos, sin importar presets numericos upstream.

## Motion Intent opcional

Forma parte del mismo documento y de su misma validacion. No crea fase, checkpoint ni aprobacion independiente.

Incluirlo solo si:

- el usuario pide motion avanzado, o el Creativo identifica un beneficio comunicativo concreto;
- el beneficio compensa complejidad, accesibilidad y rendimiento;
- existen templates y efectos identificables.

El riesgo visual alto no activa motion por defecto. Microinteracciones funcionales basicas no justifican por si solas un motion system avanzado.

Contenido minimo:

```markdown
## 10. Motion Intent
- Beneficio comunicativo:
- Nivel: micro | medio | expresivo | cinematografico

| Efecto | Intencion | Template | Riesgo | Degradacion esperada |
|---|---|---|---|---|

### Anti-reglas
- [efectos o contextos prohibidos]
```

No prescribir GSAP u otra herramienta; `crear-motion-system` resuelve la tecnologia despues. Prohibir scroll hijacking y exigir alternativa vertical si se propone narrativa horizontal.

## Criterio de calidad

- Cada adjetivo relevante produce una consecuencia visible.
- Las decisiones respetan identidad, negocio y wireframes.
- Componentes y layout tienen diferencias concretas frente a una plantilla generica.
- Se distingue lo obligatorio de lo orientativo.
- Motion Intent aparece solo si esta justificado.

Presentar el documento y las decisiones materiales. Puede validarse junto con identidad y contrato cuando las dependencias estén resueltas. Después, analizar referencias si aportan; su ausencia no reduce ambicion ni obliga a explorar. Continuar con la direccion propia suficientemente definida hacia DESIGN, framework/demo y primera pieza representativa.
