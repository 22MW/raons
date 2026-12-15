---
name: implementar-templates-wordpress
description: Inventariar e implementar templates WordPress según la ruta visual aprobada, con piloto y QA del stack real.
---

# Implementar Templates WordPress

Implementa presentación dinámica sin redefinir diseño, arquitectura ni copy.

## Inputs selectivos

Siempre: ruta de producción visual, autoridad de estilos, stack, `05-diseno/DESIGN.md` validado (narrativa y valores) y templates/pantallas afectadas.

Leer solo para cada template afectado:

- fila de `02-estrategia/planificacion-urls.csv`;
- sección correspondiente de wireframes y arquitectura;
- contenido disponible;
- maqueta concreta y CSS/mapeo solo si la ruta los requiere;
- motion system solo si existe Motion Intent implementable.

No leer carpetas completas por defecto.

Usar `preparar-contexto-visual` para el template/piloto. En ruta directa, el Desarrollador carga el generador upstream compatible completo desde la frontera operativa, con brief LMB y sin instalar su stack. En traslado, conservar el sistema aprobado: no volver a generar una direccion ni exigir Taste como redisenador. Registrar modo funcional e intencion en la documentacion del piloto/inventario existente.

## Rutas

- `sistema_lmb_portable`: usa framework y maquetas validadas como autoridad externa.
- `sistema_lmb_trasladado_wordpress`: traduce maquetas/framework al stack y documenta el cambio de autoridad.
- `implementacion_directa_wordpress`: **no exige ni inventa** `06-framework/` o `07-maquetacion/`; construye desde `DESIGN.md`, wireframe, datos y estilos globales del stack.

Bricks/Elementor/Site Editor no implican tema custom. Tema PHP solo si el stack lo exige; usar `crear-tema-wordpress` para el contenedor.

## Inventario y autorización

Generar o actualizar `06-implementacion/frontend/inventario-templates-wordpress.md` solo cuando el alcance incluya varios templates o exista ambigüedad. Si la petición identifica un template acotado, trabajar directamente con su fuente. Una autorización del conjunto cubre el inventario y su implementación normal.

## Implementación

Durante implementacion o ante una peticion sobre una web publicada, contrastar nuevos componentes con `Editabilidad del contenido` aunque ya exista contrato y activar la deteccion continua de `definir-editabilidad`. Analizar contenido y render reales para proponer su desglose en datos, manteniendo cuerpo nativo y gestor de campos donde corresponda. Una decision anterior de usar content no cierra la revision; conservar diseno/valores y consultar solo diferencias no acordadas. No mutar produccion o migrar datos vivos sin autorizacion del entorno.

Consumir `Editabilidad del contenido` de arquitectura segun `definir-editabilidad`, tambien en ruta directa sin maqueta. Si falta, resolver el acuerdo afectado antes de cerrar su implementacion. Comprobar recurso/campos reales, interfaz editorial y permisos en backend; usar nativos y API del propietario, no inventar campos desde el HTML ni copiar terminos/usuarios/productos a options porque se muestran en varias paginas. Conectar cada ID con su fuente/contexto y mantener layout/estilos en templates, sin builder para el mantenimiento de contenido acordado.

1. Verificar backend y canales requeridos.
   Comprobar tambien gestor de campos y canal acordados en `definir-editabilidad`: campos adicionales de JetEngine/ACF u otro gestor existente se implementan con ese gestor, no como meta boxes propias por comodidad. MCP dedicado o Novamira solo con ability/schema verificados; sin MCP, conservar el plugin mediante API/canal oficial o procedimiento manual. Falta de MCP no equivale a falta de gestor ni justifica sustituirlo por custom. Verificar definicion/asociacion en el gestor y que su interfaz guarda el valor que consume el render.
2. Inspeccionar/reutilizar templates, globals, clases, variables y componentes existentes.
3. En un sistema nuevo crear foundation/demo y UN piloto representativo en borrador/no publicado antes de expandir; para un unico template es la propia unidad. En cambios puntuales no reconstruir el sistema.
4. Conectar datos con APIs/tags reales; no inferir campos.
5. Ejecutar QA y fidelidad independiente sobre el piloto; obtener validacion visual humana antes de expandir un nuevo lenguaje visual. Si ya existe un checkpoint sobre maquetas, verificar que la traduccion lo mantiene; no reabrirlo sin deriva material.
6. Implementar únicamente templates autorizados.

### Bricks

Leer `sistema-lmb/documentos/operativa/mcp-bricks.md`. Descubrir abilities/schemas. Antes de globals, leer design context. Para dynamic data, listar y previsualizar tags con `postId` representativo; `unknownTags` debe quedar vacío. Guardar ownership/digest/revision y snapshot de recursos globales sin revisión.

### Tema PHP

Conservar HTML, clases e interacciones de la maqueta aplicable; convertir header/footer/parts y datos con APIs WordPress. Encolar assets; no enlazar rutas internas de fases. La lógica de negocio queda en plugin propio.

## QA

- Autoridad de estilos única y coherente.
- Condiciones/fallbacks de templates correctos.
- Datos y estados vacíos reales.
- Edicion funcional acordada: actor permitido cambia/guarda/recarga y ve el render; cambios globales llegan a sus consumidores y locales no alteran otros objetos. Actor no autorizado no escribe por otras pantallas/API; listas respetan operaciones/limites y un vacio no recupera silenciosamente el hardcode antiguo. Sin prueba real, registrar pendiente, no verificado. Crear campos o capturar la UI no acredita persistencia/permisos.
- Responsive, accesibilidad básica, navegación, assets, consola e interacciones.
- Motion solo si está aprobado y cubre `prefers-reduced-motion`.
- Rollback real para templates y globals.
- Sin rediseño, campos inventados ni sistemas paralelos.

Aplicar `auditar-ui` en el render real, `revisar-fidelidad-visual` en contexto nuevo para piloto/traslado material y `revisar-motion` si procede. Un build, export JSON o respuesta de ability correcta no demuestra fidelidad renderizada. Guardar capturas y resultados en QA frontend con ruta/viewport/estado/version. `ship` del reviewer no publica ni sustituye la validacion humana.

## Outputs

- Inventario.
- `mapeo-diseno-stack.md` cuando el stack posee la autoridad.
- Recursos implementados bajo `web/` o en WordPress real.
- QA frontend y resumen en `06-implementacion/`.

SEO técnico se implementa con `implementar-seo-tecnico`, no aquí.
