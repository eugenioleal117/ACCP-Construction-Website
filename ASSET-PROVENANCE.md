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

## Identidad y tipografías

`logo-light.svg`, `logo-dark.svg`, `mark.svg`, `mark-light.svg` y `favicon.svg` son copias de los maestros aprobados de la identidad Fachada abierta. `mark-light.svg` conserva la variante Ivory del símbolo. La preparación de la demo no modificó su geometría ni sus colores.

Inter y Barlow Condensed se sirven desde `public/assets/fonts/`. Sus licencias SIL Open Font License 1.1 se conservan en `Inter-LICENSE.txt` y `Barlow-LICENSE.txt`, dentro de la misma carpeta. La publicación de este repositorio no concede una licencia abierta sobre la marca ni sobre las fotografías de ACCP.

El sitio incluye un aviso general del uso de IA en el pie. La selección y el contexto de las imágenes deben seguir diferenciando los conceptos de la actividad documentada de ACCP.
