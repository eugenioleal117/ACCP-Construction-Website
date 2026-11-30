# ACCP Construction Website

Demostración del nuevo sitio de ACCP Construction para que Eugenio y los socios revisen el diseño, los contenidos y los recorridos antes de aprobar la implementación final. La prioridad comercial es 60 % comercial y 40 % residencial.

El proyecto usa Astro con salida estática, inglés como idioma inicial y español con páginas propias. La identidad conserva el logo Fachada abierta, Barlow Condensed, Inter y el eslogan exacto **Build with Precision**.

## Ejecutar y compilar

Requiere Node.js 24 y pnpm 11.25.0. Instale las dependencias desde el archivo de bloqueo:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

El servidor local utiliza la base `/ACCP-Construction-Website/`. Abra la dirección que muestre Astro con ese prefijo.

```sh
pnpm build
pnpm preview
```

La compilación genera el sitio en `dist/`. `pnpm preview` permite revisar esa salida antes de publicarla.

## Páginas y contenido

Comercial y Residencial tienen recorridos diferentes dentro del mismo sistema visual. Cada servicio tiene su propia URL y una página equivalente en español. El selector de idioma del pie conserva el contexto de navegación.

- `src/pages/`: generación de rutas y página 404.
- `src/data/services.json`: catálogo y textos de servicios en EN/ES.
- `src/lib/site.js`: rutas y enlaces con la base del proyecto.
- `src/components/`: navegación, formulario de demostración, videos y contenido bilingüe.
- `src/scripts/main.js`: interacción del navegador; `preferences.js` gestiona consentimiento y tema, y `home-media.js` controla los fondos animados.
- `src/styles/global.css`: estilos base, adaptación móvil y movimiento; `themes.css` conserva los refinamientos de cabecera fija, portadas y distribución responsive. Los colores se fijan por página, sin selector de apariencia.
- `public/assets/`: imágenes, videos, logos y fuentes.

La procedencia y las limitaciones del material visual se describen en [ASSET-PROVENANCE.md](ASSET-PROVENANCE.md). Los conceptos comerciales y los timelapses no representan obras terminadas de ACCP.

## Portadas, temas y fotografías

La portada incorpora `hero-commercial-timelapse.mp4`, un tercer video conceptual independiente de los dos videos de categoría, que se conservan. Muestra la construcción de unas oficinas modernas de dos plantas con cubierta plana. Dura 20,04 segundos y su exportación web mide 1344 × 768 y pesa 3,75 MB. Conserva la marca de HeyGen; no es una entrega en 1080p. Su póster es `hero-commercial-poster.jpg`.

Inicio, Comercial y Residencial abren con un video a sangre desde el borde superior, detrás de la cabecera fija. Al comenzar, la navegación es transparente; al desplazarse toma la superficie del tema para mantener la lectura. Los tres videos son bucles silenciosos sin botones de reproducción ni banners de película separados. Respetan movimiento reducido, ahorro de datos, visibilidad de la sección y pestaña oculta. Los archivos y pósteres de las dos categorías se conservan; ahora se muestran en sus portadas.

El tema inicial sigue la preferencia del sistema y puede cambiarse desde la cabecera. El modo claro utiliza Ivory y Limestone; el oscuro utiliza Midnight y Structural Blue. Ambos se aplican a todas las páginas. Los fondos fotográficos mantienen su contraste y la cabecera conserva el símbolo con el descriptor CONSTRUCTION en todos los anchos. El cuestionario inicial es más ancho y muestra “Southwest Florida” debajo del cuadro.

Las entradas Comercial y Residencial ocupan dos columnas del mismo ancho y altura, con contenido centrado; en móvil se apilan con las mismas dimensiones entre sí. Esta composición 50/50 no modifica la prioridad comercial 60/40 del negocio. Comercial alterna oficinas, almacén y restaurante; Residencial alterna exterior, cocina y sala. Ambos fondos cambian automáticamente cada 4 segundos, manteniendo los títulos, textos y tipografías. Cada entrada tiene únicamente flechas de imagen anterior y siguiente, separadas del enlace a la categoría. El puntero sobre el panel no detiene la rotación; el foco de teclado puede suspenderla mientras se opera el control. La rotación automática se detiene fuera de pantalla, con la pestaña oculta, movimiento reducido o ahorro de datos. Las flechas permiten cambiar de imagen manualmente.

Los tres servicios destacados de Inicio incluyen fotografías. Residencial añade tres entradas fotográficas y la página Sobre ACCP incluye dos fotografías de obra, sin presentarlas como retratos de los socios. Esta última distingue la constitución de la empresa de la trayectoria anterior de Christopher Chipelo, presidente, y Aaron T. Phillips, vicepresidente. Su reconocimiento BBB enlaza al perfil oficial y utiliza el sello original del organismo.

La referencia de licencia `CGC1535015` aparece debajo de la región en Inicio y en la introducción de Sobre ACCP, con etiqueta bilingüe y enlace a la consulta oficial de DBPR. La comprobación del número y el límite de la consulta de estado se documentan en `ASSET-PROVENANCE.md`.

## Alcance de la demostración

El cuestionario permite probar los pasos, sus validaciones y la confirmación final. Incluye Other/Otro como alternativa compartida por ambas categorías. No envía consultas, no sube adjuntos y no conserva datos de contacto. Use datos de ejemplo.

Las tres casillas de preferencias comienzan desmarcadas. Necesarias permite recordar consentimiento y tema en este dispositivo; el sitio y el cuestionario funcionan sin marcarla. Solo con esa autorización se escribe `accp-demo-preferences-v2` en `localStorage`. En caso contrario se elimina la persistencia previa y las elecciones se mantienen en memoria de la página. El registro anterior `accp-demo-consent-v1` se retira. Analítica y marketing siguen siendo controles de demostración y no activan rastreadores. El diálogo permite aceptar todas o guardar una selección.

Al volver desde BFCache o recibir cambios de almacenamiento de otra pestaña, el controlador reconcilia las revocaciones. Cambiar el tema vuelve a comprobar la autorización antes de escribir. Un rechazo local se conserva hasta que el usuario vuelva a aceptar Necesarias expresamente.

Declaraciones/Declarations reúne los avisos sobre IA, medios conceptuales y funcionamiento del cuestionario. Su enlace aparece en el pie después de Configurar cookies/Cookie settings; el aviso extenso anterior se retiró del pie. En pantallas estrechas, la columna de contacto queda junto a los datos de la empresa.

La demo incluye enlaces de llamada y WhatsApp que pueden abrir aplicaciones externas. La privacidad, los términos y los controles de consentimiento son propuestas para revisión. Antes de operar el servicio real deben adaptarse a los proveedores y tratamientos de datos que se contraten.

El video de la categoría Comercial es provisional: conserva una marca visible de HeyGen y presenta limitaciones de resolución y acabado de la cubierta. Su aceptación para la web final sigue pendiente. El video de la categoría Residencial también es una visualización conceptual. Ambos son distintos del nuevo video de portada.

El backend de formularios, la verificación anti-spam, los correos, la conservación de leads y consentimientos, la analítica real y el CRM quedan para las etapas posteriores. La demo solicita a los buscadores que no la indexen. La revisión de accesibilidad y SEO de esta propuesta no certifica cumplimiento legal ni posiciones en buscadores.

## Publicación de la propuesta

La URL configurada para GitHub Pages es:

<https://eugenioleal117.github.io/ACCP-Construction-Website/>

El workflow `.github/workflows/deploy.yml` compila y publica al recibir cambios en `main`; también admite ejecución manual. En el repositorio, configure **Settings → Pages → Source → GitHub Actions**. El flujo sigue la [guía oficial de Astro para GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) y fija Node 24 y pnpm 11.25.0.

Esta fase utiliza la dirección de GitHub Pages. La migración del dominio de ACCP y la contratación de servicios de producción se realizarán después de la aprobación. Los documentos internos, las credenciales y los datos de clientes permanecen fuera del repositorio público.

## Siguientes decisiones

Después de aprobar el diseño definitivo en GitHub se presentarán el listado final de servicios a contratar y la cotización actualizada en USD. El CRM propio corresponde a la fase dos. Los casos de proyectos se incorporarán cuando se disponga de documentación y autorizaciones para publicarlos.

La guía de diseño se consulta desde el mapa compacto `DESIGN.md`; su texto completo se conserva en `.impeccable/design-full.md`. El índice `.impeccable/design.json` refleja la paleta fija por página. La configuración de Impeccable registra `buildPath: comp` para nuevas superficies: composición visual primero, conforme al flujo solicitado; esta demo existente se sigue refinando en Astro.
