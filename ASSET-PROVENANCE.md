# Procedencia del material visual

Los recursos de esta demostración incluyen fotografías aportadas por ACCP, ilustraciones comerciales generadas con IA y tres videos conceptuales. Las ilustraciones y los timelapses muestran posibilidades de construcción; no documentan proyectos terminados de ACCP.

## Fotografías aportadas por ACCP

Estas ocho imágenes provienen de fotografías de propiedades o trabajos de reforma proporcionadas por ACCP. Antes de preparar la web recibieron correcciones de exposición, color y perspectiva asistidas por IA. Su uso no acredita un portafolio de construcción residencial desde cero.

| Archivo en `public/assets/` | Contenido | Dimensiones web |
|---|---|---|
| `residential-exterior.webp` | Exterior residencial | 1448 × 1086 |
| `kitchen.webp` | Cocina | 1400 × 1050 |
| `bathroom.webp` | Baño | 1050 × 1400 |
| `living.webp` | Interior residencial | 1050 × 1400 |
| `deck.webp` | Terraza junto al agua | 1050 × 1400 |
| `renovation.webp` | Detalle de reforma | 1400 × 1050 |
| `construction.webp` | Obra interior en curso | 1400 × 1050 |
| `team.webp` | Equipo durante una reforma | 1400 × 1050 |

## Ilustraciones comerciales

Los cinco recursos siguientes son conceptos generados con IA. No representan inmuebles construidos por ACCP ni deben utilizarse como casos de éxito.

| Archivo en `public/assets/` | Contenido conceptual | Dimensiones web |
|---|---|---|
| `commercial-building.webp` | Edificio comercial en construcción | 1448 × 1086 |
| `commercial-office.webp` | Oficinas | 1400 × 933 |
| `commercial-warehouse.webp` | Almacén | 1400 × 933 |
| `commercial-restaurant.webp` | Restaurante | 1400 × 933 |
| `commercial-interior.webp` | Adecuación de interiores comerciales | 1400 × 1050 |

La preparación para la web convirtió las trece imágenes a WebP con calidad 80 y ajustó su tamaño, sin recortarlas, añadir elementos ni retocar su contenido. Los archivos originales permanecen intactos. Cada WebP pesa menos de 500 KB.

## Fondos rotatorios de la portada

La entrada Comercial reutiliza `commercial-office.webp`, `commercial-warehouse.webp` y `commercial-restaurant.webp`, en ese orden. Los tres mantienen su clasificación de conceptos comerciales generados con IA. La entrada Residencial reutiliza `residential-exterior.webp`, `kitchen.webp` y `living.webp`, fotografías aportadas por ACCP con las correcciones descritas arriba. La rotación no cambia su procedencia ni acredita proyectos nuevos.

Los fondos cambian automáticamente cada 6 segundos en ambas categorías, con flechas de imagen anterior y siguiente y sin botón de pausa. Los paneles tienen las mismas dimensiones y el contenido centrado; los textos permanecen fijos. El puntero no suspende la rotación. El foco de teclado puede suspenderla temporalmente; con movimiento reducido o ahorro de datos detectado no hay rotación automática. Las flechas conservan el cambio manual de imagen. La presentación no recorta ni modifica los archivos originales; utiliza el encuadre del contenedor mediante CSS.

## Fotografías en servicios e historia

Los tres servicios destacados de Inicio reutilizan las imágenes de su catálogo. Las tres entradas fotográficas residenciales y las dos fotografías de Sobre ACCP reutilizan los recursos aportados por la empresa. `team.webp` muestra trabajo de renovación y `construction.webp` una obra interior; ninguna se identifica como retrato de Christopher Chipelo o Aaron T. Phillips. Estos cambios de presentación no añaden fotografías ni acreditan casos nuevos.

## Videos

| Recurso | Procedencia y alcance |
|---|---|
| `residential-timelapse.mp4` | Visualización conceptual generada con IA para una propuesta anterior. Dura 20 segundos, mide 1120 × 640 y se conservó sin cambios en el archivo de video. |
| `residential-timelapse-poster.jpg` | Portada conceptual del video residencial, conservada desde la propuesta anterior. Mide 1344 × 768. |
| `commercial-timelapse.mp4` | Visualización conceptual generada con HeyGen Video 1. La versión web mide 1344 × 768 y dura aproximadamente 20 segundos. Se exportó en H.264 sin audio, con inicio rápido y sin ampliar ni recortar la imagen. |
| `commercial-poster.jpg` | Portada extraída del video comercial. Comparte su carácter conceptual y sus limitaciones. |
| `hero-commercial-timelapse.mp4` | Tercer video independiente, generado con HeyGen Video 1, ID `cf160bef9a584c86b3cff0652f468815`. Visualización de apariencia fotográfica de unas oficinas modernas de dos plantas con cubierta plana. La exportación web dura 20,042 segundos, mide 1344 × 768 y pesa 3.749.809 bytes (3,75 MB decimales). H.264 sin audio, con inicio rápido y sin ampliación. El prompt, origen y revisión se registran en [qa/hero-video.json](qa/hero-video.json). |
| `hero-commercial-poster.jpg` | Fotograma del segundo 19 del nuevo video de portada, de 1344 × 768 y 117.943 bytes. Conserva la marca del proveedor y el carácter conceptual del video de origen; su extracción consta en [qa/hero-video.json](qa/hero-video.json). |

El video de la categoría Comercial conserva la marca visible de HeyGen. El resultado tiene una cubierta inclinada con un acabado que no satisface por completo la apariencia de edificio terminado prevista para producción. También tiene una resolución inferior a la solicitada originalmente. Su aceptación para la web final sigue pendiente; esta actualización conserva ese archivo.

El nuevo video de portada y su póster también conservan la marca visible de HeyGen. Se solicitó 1080p, pero el proveedor entregó 1344 × 768; no se amplió para simular la resolución solicitada. El encuadre presenta una ligera deriva y el edificio ocupa más espacio que el previsto en el prompt. Estas limitaciones permanecen registradas en la revisión. Ninguno de los tres videos documenta una obra ejecutada por ACCP.

Los dos films de categoría ahora ocupan las portadas de Comercial y Residencial. Los tres se presentan como fondos silenciosos en bucle, sin controles visibles ni bloques de película independientes. El controlador respeta movimiento reducido, ahorro de datos y visibilidad. El tema claro u oscuro no modifica los archivos de imagen o video.

## Sello BBB

`public/assets/bbb-accredited.svg` es el sello oficial de empresa acreditada enlazado desde el [perfil de ACCP en BBB](https://www.bbb.org/us/fl/cape-coral/profile/general-contractor/accp-construction-corp-0653-90448585). Se obtuvo de [Accredited Business Seal, No Rating, RGB](https://m.bbb.org/brand/seals/Accredited_Business_Seal_NoRating_RGB.svg) y se guardó sin alterar sus 12.093 bytes. SHA-256: `e43451680c53ea4911c37cc595c3f225c292c08e0a689b2c2c92bebe5a0b7813`.

El sello no incorpora calificación. La página muestra A+ en texto separado y enlaza al perfil, que también indica acreditación desde el 30 de octubre de 2024. La comprobación se realizó el 30 de noviembre de 2026 y consta en el registro local `qa/founders-trust-evidence.md`. El sello conserva la identidad de BBB; no es un recurso generado con IA ni una verificación de licencia o seguro de construcción.

## Referencia de licencia

`License.astro` muestra `CGC1535015` en Inicio y Sobre ACCP y enlaza a la [consulta oficial de licencia de DBPR](https://www.myfloridalicense.com/wl11.asp?licnbr=CGC1535015&mode=1&namechange=Y). El número se contrastó con `ACCP Construction Services.pdf` (páginas 1 y 18), el sitio actual de ACCP, la lista de contratistas de Lee County y el perfil de BBB. La consulta directa de estado en DBPR devolvió errores HTTP 502/403 en esta revisión; no se confirmó su estado activo en DBPR ni una fecha de vencimiento. La interfaz publica la referencia y el enlace de consulta, sin añadir esas afirmaciones.

## Identidad y tipografías

`logo-light.svg`, `logo-dark.svg`, `mark.svg`, `mark-light.svg` y `favicon.svg` son copias de los maestros aprobados de la identidad Fachada abierta. `mark-light.svg` conserva la variante Ivory del símbolo. La preparación de la demo no modificó su geometría ni sus colores.

Inter y Barlow Condensed se sirven desde `public/assets/fonts/`. Sus licencias SIL Open Font License 1.1 se conservan en `Inter-LICENSE.txt` y `Barlow-LICENSE.txt`, dentro de la misma carpeta. La publicación de este repositorio no concede una licencia abierta sobre la marca ni sobre las fotografías de ACCP.

Los avisos sobre IA y medios conceptuales se reúnen en Declaraciones/Declarations, enlazado desde el pie después de Configurar cookies/Cookie settings. La selección y el contexto de las imágenes deben seguir diferenciando los conceptos de la actividad documentada de ACCP.


## Revisión de vivienda — 2026-11-30

`residential-concept.webp` (1536 × 1024) reutiliza, sin alteraciones, `ACCP-Proposal-4-Built-in-Precision/assets/florida-residence-v3.webp`. Es la casa conceptual generada con ImageGen de la propuesta anterior, documentada en su `ASSET-PROMPTS.md` (revisión 03). Sustituye la fotografía `residential-exterior.webp` en las entradas residenciales, los servicios y las áreas de servicio. Las imágenes `kitchen.webp` y `living.webp` mantienen su procedencia fotográfica original. La casa conceptual no acredita una obra ejecutada por ACCP; su naturaleza está cubierta por Declaraciones. No se modificaron los archivos de video ni sus posters de categoría.

El sello oficial de BBB ya es vectorial y transparente, con viewBox ajustado a sus formas. La revisión retira el fondo blanco y el padding de su contenedor web; no recorta letras, altera sus colores ni cambia el SVG oficial.
