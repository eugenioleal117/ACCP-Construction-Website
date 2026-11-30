---
name: "ACCP Construction"
description: "Sistema visual implementado de la demostración bilingüe de ACCP."
colors:
  midnight: "#0e2233"
  blue: "#284f6b"
  burgundy: "#8a3444"
  limestone: "#d8cbb7"
  ivory: "#f4f1ea"
  white: "#fff"
  ink: "#142c3e"
  muted-dark: "#b7c7d2"
  muted-light: "#526373"
  line-dark: "rgba(216,203,183,.26)"
  line-light: "rgba(14,34,51,.18)"
  action-hover: "#712838"
  footer-midnight: "#091c2b"
typography:
  display:
    fontFamily: "Barlow, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(3.4rem,6.8vw,6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-.02em"
  headline:
    fontFamily: "Barlow, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(2.5rem,4.3vw,4.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-.02em"
  title:
    fontFamily: "Barlow, 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(1.7rem,2.4vw,2.3rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-.02em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.65
  action:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.35
  lead:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "clamp(1.25rem,1.7vw,1.55rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-.015em"
rounded:
  control: "3px"
  field: "2px"
  circle: "50%"
spacing:
  gutter: "clamp(24px,4.6vw,80px)"
  gutter-mobile: "23px"
  section: "clamp(70px,7.5vw,112px)"
  section-mobile: "64px"
components:
  button-primary:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.ivory}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "14px 23px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.ivory}"
  button-small:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.control}"
    padding: "12px 17px"
  button-outline:
    backgroundColor: "transparent"
    rounded: "{rounded.control}"
    padding: "14px 23px"
  button-outline-hover:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.ivory}"
  text-link:
    backgroundColor: "transparent"
    padding: "0 0 8px"
  icon-button:
    backgroundColor: "transparent"
    padding: "7px"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.field}"
    padding: "13px 12px"
  navigation-link:
    backgroundColor: "transparent"
    padding: "15px 0"
  catalog-filter:
    backgroundColor: "transparent"
    rounded: "{rounded.control}"
    padding: "10px 17px"
  catalog-filter-selected:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.midnight}"
  service-row:
    backgroundColor: "transparent"
    padding: "26px 0"
  project-choice:
    backgroundColor: "transparent"
    padding: "18px"
---

# Design System: ACCP Construction

## Overview

**Creative North Star: "Fachada abierta"**

La identidad Fachada abierta se expresa mediante planos de Midnight y Structural Blue, superficies claras de Ivory y Limestone y acentos Burgundy para las acciones. Los títulos condensados dan escala a la arquitectura; Inter organiza las explicaciones y los controles. Las fotografías ocupan campos amplios y el contenido de servicios se ordena mediante filas y separadores. La combinación de colores se fija por página: Home y Comercial usan Midnight con bandas Ivory; Residencial, About y las páginas de lectura usan Ivory. El pie y el menú móvil permanecen oscuros, el cuestionario inicial usa Structural Blue y los avisos y formularios usan Ivory. No hay selector de apariencia.

El sistema utiliza esquinas casi rectas, iconos de trazo fino y profundidad concentrada en las imágenes y los elementos flotantes. El movimiento acompaña el acceso a contenido o confirma una interacción. Las entradas de título y los desplazamientos de imágenes respetan movimiento reducido; el contenido permanece visible sin depender de la animación.

Estado: demostración con refinamientos solicitados por el usuario para revisión de los socios. Esta documentación no atribuye aprobación definitiva ni verificación en dispositivos reales. Los colores auxiliares describen la interfaz existente. Las rampas tonales del sidecar son muestras derivadas para el visor, no nuevas tintas autorizadas.

**Key Characteristics:**

- Contraste entre superficies arquitectónicas oscuras y zonas claras de lectura.
- Barlow Condensed para títulos e Inter para texto y controles.
- Filas editoriales con separadores finos y fotografías sin marcos ornamentales.
- Acciones Burgundy y foco visible que cambia según el fondo.
- Composición adaptable con controles nativos y movimiento reducido.

La autoridad visual es el manual, las correcciones del usuario y el contrato de la superficie. `src/styles/global.css` conserva los estilos base; `src/styles/themes.css` contiene los refinamientos de navegación, medios y distribución responsive. Los componentes Astro y los módulos de interacción completan el sistema. Los fragmentos del sidecar y los tokens iniciales describen las primitivas; cada página conserva la combinación de superficies aprobada. La documentación no sustituye la revisión del resultado renderizado.

## Colors

Los azules estructurales y los neutros minerales sostienen la interfaz; Burgundy identifica las acciones.

### Primary

- **Structural Blue** (`colors.blue`): superficies de apoyo y cuestionario inicial de Home.
- **Midnight** (`colors.midnight`): fondo oscuro y contraste de los campos fotográficos; también texto sobre Ivory.

### Secondary

- **Burgundy** (`colors.burgundy`): acciones, selección de texto y foco sobre fondos claros.
- **Tono de hover de acción** (`colors.action-hover`): variación existente del botón principal, limitada a hover con puntero fino.

### Neutral

- **Ivory y Limestone** (`colors.ivory`, `colors.limestone`): lectura clara, paneles y contraste sobre fondos oscuros.
- **White e Ink** (`colors.white`, `colors.ink`): fondo de campos y texto en superficies claras.
- **Texto secundario** (`colors.muted-dark`, `colors.muted-light`): explicaciones de menor jerarquía según el fondo claro u oscuro.
- **Separadores** (`colors.line-dark`, `colors.line-light`): bordes translúcidos; algunos paneles locales ajustan su opacidad.
- **Midnight del pie** (`colors.footer-midnight`): campo continuo del footer en todas las páginas.

### Contraste por página

La combinación de colores queda fijada por el contenido y no depende de la apariencia del dispositivo. Home y Comercial usan Midnight, con bandas Ivory para separar contenido. Residencial, los servicios residenciales, About, Proceso, Áreas, FAQ y las páginas legales usan Ivory con texto oscuro. Los videos conservan sus portadas y capas de contraste aprobadas. El pie y el menú móvil permanecen oscuros; el cuestionario de portada mantiene Structural Blue y los formularios y avisos usan Ivory. Burgundy guía las acciones.

No hay selector claro/oscuro ni detección de `prefers-color-scheme`. Se retiró el arranque de tema. Las preferencias de cookies y sus controles se conservan; el campo heredado `theme` del registro v2 solo mantiene la compatibilidad con pestañas antiguas y no modifica la apariencia.

**The The Brand Palette Rule Rule.** Conserve los cinco colores de marca y los auxiliares de lectura existentes. No añada un acento naranja ni recoloree el logotipo.

## Typography

**Display Font:** Barlow Condensed 600, cargada con el alias Barlow y respaldo Arial Narrow, Arial y sans-serif.

**Body Font:** Inter, con respaldo Arial y sans-serif. Las fuentes locales utilizan `font-display: swap`.

Los títulos son condensados y compactos. Los párrafos de lectura se alinean a la izquierda; las dos entradas de categoría de Inicio centran su contenido. El código utiliza Inter 400 para lectura, 500 en etiquetas y enlaces, y 600 en algunos controles. Este último peso describe la implementación, no una revisión del manual.

### Hierarchy

- **Display:** `typography.display`, títulos de página.
- **Headline:** `typography.headline`, encabezados de sección.
- **Title:** `typography.title`, encabezados de grupos y sectores.
- **Body:** `typography.body`, lectura principal; ancho general de párrafo limitado a (72ch).
- **Label:** `typography.label`, etiquetas del cuestionario.
- **Action:** `typography.action`, botón principal.
- **Lead:** `typography.lead`, frases de entrada.

Inicio conserva el interlineado .93 y el límite de (96px) de escritorio; los estilos responsive aplican `clamp(58px,15vw,78px)` en móvil. Las portadas de categoría utilizan `clamp(64px,7.5vw,96px)` con interlineado .95 y `clamp(54px,13vw,78px)` en móvil. Estas medidas son variantes de esos heroes. El texto de entrada de los campos conserva (16px); etiquetas y textos auxiliares pueden ser menores.

### Refinement type steps

La escala principal conserva sus primitivas. Los componentes del refinamiento utilizan estos tamaños locales:

| Tamaño en px | Uso |
|---|---|
| 9 | Descriptor CONSTRUCTION únicamente en la cabecera más estrecha |
| 11 | Referencia de licencia y metadatos |
| 13 | Etiquetas y textos auxiliares |
| 15 | Texto de apoyo de las portadas y cuerpo de algunos bloques |
| 23, 24 | Entradas de texto sobre los heroes |
| 30, 32, 34, 36 | Encabezados editoriales, servicios y nombres de fundadores según componente y ancho |
| 46, 64, 78, 96 | Límites fluidos de títulos de servicios y heroes |

Estos valores describen los pasos utilizados en `themes.css` y sus componentes; el descriptor de 9px no se aplica a párrafos ni a campos del cuestionario.

**The The Two-Family Rule Rule.** Use Barlow para los títulos e Inter para lectura y controles. El nombre Barlow del CSS carga el archivo de Barlow Condensed; no lo sustituya por otra familia.

## Layout

El contenedor compartido combina un máximo de (1320px) con márgenes fluidos definidos por `spacing.gutter`. La separación vertical repetida corresponde a `spacing.section`. Hasta (650px) se utilizan sus variantes móviles.

Los pares de texto usan dos columnas; los sectores comerciales y las entradas fotográficas residenciales forman cuadrículas de tres. Inicio combina texto y comienzo de consulta, seguidos de dos entradas fotográficas del mismo ancho y altura (50/50). La prioridad del negocio sigue siendo 60% comercial y 40% residencial; no determina las dimensiones de esos paneles.

- **Hasta 1100px:** separaciones menores, cabecera más compacta y diálogo de navegación en lugar del menú horizontal y su CTA.
- **Hasta 900px:** filas fotográficas más compactas y pie en dos columnas, con contacto junto a la marca.
- **Hasta 650px:** contenido, entradas fotográficas y campos apilados; las filas de servicio con imagen colocan la foto sobre el texto y la flecha.
- **Hasta 360px:** símbolo y descriptor de cabecera más compactos, conservando CONSTRUCTION.

La cabecera fija mide (104px) en escritorio, (88px) hasta 1100px y (80px) hasta 650px, más el área segura superior. Al desplazarse se compacta a (80px), o (72px) en móvil. El pie pasa de cuatro columnas a una distribución con contacto cerca de la marca; en móvil, contacto aparece debajo de los datos de la empresa. Las capas flotantes y el desplazamiento reservan espacio para la cabecera, el área segura y el aviso de cookies.

## Elevation & Depth

El contenido ordinario se separa mediante campos de color y líneas. Las sombras se limitan al contacto flotante y al aviso de cookies; sus valores están en `extensions.shadows`. La profundidad fotográfica utiliza recorte y contraste, sin efectos sobre la marca.

Los diálogos tienen un fondo superpuesto (`rgba(6,20,30,.65)`). Los degradados oscuros locales sostienen la lectura sobre fotografías y pies de imagen; no se utilizan como relleno del logotipo.

**The The Tonal Depth Rule Rule.** Mantenga plano el contenido ordinario. Reserve las sombras de interfaz para el contacto flotante y el aviso de cookies; las fotografías utilizan su propia capa de contraste.

## Shapes

Las imágenes y superficies amplias no tienen redondeo añadido. Los controles utilizan `rounded.control`; los campos, `rounded.field`. Los círculos se reservan para flechas de entrada, progreso y confirmación. Los separadores son normalmente de (1px).

Los iconos utilizan SVG de (24 × 24), trazo de (1.5) y extremos y uniones redondeados. Los SVG oficiales de marca conservan su geometría y color originales.

## Components

### Buttons and links

El botón principal es un rectángulo Burgundy con texto Ivory y flecha; existe una variante compacta. El secundario tiene contorno y fondo transparente. El enlace de texto utiliza una línea inferior y flecha diagonal.

El hover principal usa el tono de acción extraído; el secundario pasa a Midnight. El estado presionado reduce la escala a (.98). Flechas de enlaces y servicios se desplazan (3px, -3px) al hover, únicamente con puntero fino. Los botones deshabilitados utilizan opacidad (.5).

El foco utiliza contorno de (3px), separado (5px): Limestone sobre oscuro y Burgundy sobre claro, cuestionario y avisos. Los controles de icono tienen un objetivo mínimo de (44 × 44px). Los de navegación usan fondo transparente; las flechas de carrusel mantienen Midnight con borde claro.

### Navigation and identity

La navegación horizontal marca la página actual con una línea Burgundy. La cabecera es fija en todas las páginas. Al inicio de Home, Comercial y Residencial queda transparente sobre el video desde el borde superior, sin rectángulo sólido ni separador inferior; el sombreado del film mantiene el contraste. Al desplazarse, toma el fondo oscuro o Ivory de la página. Las páginas de lectura utilizan su superficie desde el inicio. El menú móvil es un diálogo lateral oscuro con nombre accesible, enlaces Barlow, cierre y teléfono.

La cabecera combina el símbolo oficial de Fachada abierta con el descriptor CONSTRUCTION en todos los anchos. El símbolo mide (78px) en escritorio, (64px) en navegación compacta, (54px) en móvil y (48px) hasta 360px; al desplazarse se reduce donde corresponde. La variante Ivory se mantiene sobre video y superficies oscuras; la oscura corresponde a superficies claras. El menú y el pie conservan las firmas SVG oficiales. Se mantienen las formas originales del símbolo y el mínimo de (48px), sin sustituirlo por el corte Small.

### Service rows and catalog filters

La fila enlaza nombre, explicación y flecha mediante separadores, sin sombra. `ServiceList` admite `visual`, que añade una fotografía del catálogo y agrupa nombre y explicación; Inicio utiliza esta variante en sus tres servicios destacados. En móvil, la fotografía queda encima y la flecha acompaña al texto. La lista habitual conserva su estructura para el catálogo y los servicios relacionados.

Los filtros tienen contorno y baja curvatura. La selección invierte a Ivory con texto Midnight y se comunica con `aria-pressed`. Los fragmentos del sidecar muestran sus estados; el filtrado y el recuento pertenecen al comportamiento de la aplicación.

### Inquiry fields and category choices

El panel del cuestionario usa Ivory y organiza tres pasos con títulos que reciben el foco y progreso circular. Los campos usan fondo blanco, borde de control y etiqueta superior. Los errores se agrupan en Burgundy; los campos afectados reciben `aria-invalid`.

Las categorías utilizan radios nativos y su selección aplica un fondo claro auxiliar con borde Structural Blue. Other/Otro es una opción compartida al final de la lista de servicios. Las casillas de privacidad y marketing comienzan sin seleccionar. El recorrido pertenece al demo y no realiza envíos.

El primer paso de la portada tiene un ancho de escritorio de (430px) y padding de (32px), con superficie Structural Blue y texto Ivory. La región “Southwest Florida” se sitúa debajo del cuadro del cuestionario. El ancho y los espacios se ajustan en pantallas estrechas; el formulario se apila debajo del eslogan en móvil.

### Films and floating layers

Los tres videos abren Home, Comercial y Residencial como fondos a sangre desde el borde superior, con `cover` y una capa de contraste. Los dos films de categoría se conservan como archivos y ahora quedan detrás de sus títulos y CTA. No tienen controles visibles, banners de película ni sección de reproducción separada. El espacio superior del contenido incluye la altura de navegación para que la cabecera fija no oculte los textos. `data-ambient-section` y `data-ambient-video` identifican los fondos; el controlador considera visibilidad, ahorro de datos y movimiento reducido antes de cargar o reproducirlos.

Las entradas Comercial y Residencial comparten ancho, altura, padding y alineación central. La fila usa dos columnas iguales (50/50); en móvil se apila y mantiene la misma altura para ambos paneles. El 60/40 corresponde a la prioridad comercial del negocio, no a las dimensiones de estas entradas. Los textos aprobados y los enlaces a cada categoría permanecen.

El grupo de contacto flota a la derecha y se ensancha en móvil. Se oculta mientras aparece el aviso de cookies o se edita un campo. Aviso y preferencias usan Ivory con texto Midnight. El diálogo tiene tres casillas editables inicialmente desmarcadas y botones Aceptar todas y Guardar mis preferencias. Necesarias solo autoriza recordar preferencias en el dispositivo; el sitio y el cuestionario funcionan sin marcarla. Solo se persiste `accp-demo-preferences-v2` cuando esa casilla está aceptada. Al rechazarla se elimina la persistencia y las elecciones quedan en memoria de la página; el registro anterior v1 se retira. Analítica y marketing no activan seguimiento en la demo.

### About and declarations

Sobre ACCP combina dos fotografías de obra con bloques separados de fundadores e historia. Christopher Chipelo figura como presidente y Aaron T. Phillips como vicepresidente. La constitución de ACCP en Florida el 1 de febrero de 2023 permanece separada de la trayectoria anterior de los socios; las fotos no se presentan como retratos identificados de ellos.

`License.astro` presenta la referencia `CGC1535015` con etiqueta bilingüe y enlace oficial de DBPR. Se sitúa debajo de la región en Inicio y en la introducción de Sobre ACCP. Su presentación no añade estado activo ni vencimiento; el alcance de la comprobación consta en `ASSET-PROVENANCE.md`.

El sello BBB original enlaza al perfil oficial; la calificación A+ y la acreditación desde el 30 de octubre de 2024 aparecen como texto separado. Su procedencia y la comprobación del 30 de noviembre de 2026 están en `ASSET-PROVENANCE.md` y el registro local `qa/founders-trust-evidence.md`.

Declaraciones/Declarations reúne los avisos de IA, medios conceptuales y funcionamiento demostrativo del cuestionario. Su enlace en el pie sigue a Configurar cookies/Cookie settings. El párrafo extenso de aviso ya no ocupa todas las páginas.

### Motion

Web Animations API e IntersectionObserver ejecutan las entradas de título con duración de (720ms) y escalonamiento de (90ms) por línea. En la portada, cada una de las dos líneas interiores (`data-line`) tiene un envoltorio (`line-mask`) con `overflow: hidden`; la línea se desplaza desde (100px) dentro de esa máscara. Los demás encabezados utilizan (28px). Los bloques que entran después de cargar utilizan (24px); los ya visibles no reciben ese efecto. Las imágenes responden al hover con escala (1.04).

Los fondos de Comercial y Residencial alternan tres imágenes por categoría con una disolvencia de (1000ms), a intervalos de (3000ms) en ambos paneles. Los textos no se desplazan ni cambian con la imagen. Las flechas de imagen anterior y siguiente son botones nativos separados del enlace de navegación; no hay botón de pausa en los carruseles. El puntero sobre un panel no suspende la rotación; el foco visible de teclado puede suspenderla mientras se opera el control. Solo se muestra una nueva foto después de cargarla. Los tres films ambientales y las secuencias automáticas se detienen fuera de pantalla o con la pestaña oculta. Las preferencias de movimiento reducido y ahorro de datos desactivan la reproducción y rotación automáticas; los films conservan el póster y las flechas de los carruseles permiten cambiar de imagen manualmente.

Con movimiento reducido se omiten las entradas JavaScript, se neutraliza el movimiento de imagen y se reducen las transiciones CSS. El contenido permanece visible sin estas APIs. `extensions.motion` conserva curvas y duraciones; esta documentación no atribuye una biblioteca React al código actual.

## Do's and Don'ts

### Do:

- Do conserve los SVG oficiales de Fachada abierta y el literal Build with Precision.
- Do conserve CONSTRUCTION en la cabecera a cualquier ancho, el símbolo oficial con su mínimo de 48 px y las firmas SVG de menú y pie.
- Do conserve las parejas de texto/fondo y el foco visible en superficies claras y oscuras.
- Do compruebe ambas lenguas en los mismos anchos, sin recortar títulos o etiquetas.
- Do mantenga los tres fondos de video sin controles visibles, las flechas de los carruseles y el comportamiento de movimiento reducido.
- Do conserve el contraste fijo por página y persista las preferencias de cookies solo con Necesarias aceptada.
- Do diferencie imágenes conceptuales de obras documentadas en el contenido que las acompaña.

### Don't:

- Don't introduzca naranja, efectos sobre el logotipo o una identidad distinta.
- Don't añada sombras a todas las filas ni convierta el catálogo en tarjetas redondeadas.
- Don't oculte contenido de forma permanente para preparar una animación.
- Don't dependa del hover para comunicar una acción o revelar información necesaria.
- Don't convierta esta extracción en una aprobación visual, de los socios o de cumplimiento de accesibilidad.


### Ajuste de distribución — 2026-11-30

En Home móvil, el cuestionario aparece después de un intervalo mayor bajo la introducción para dejar visible la construcción animada. Las portadas y videos de Comercial y Residencial permanecen intactos. About reúne los fundadores en dos columnas en escritorio y una en móvil, con márgenes de 24–40px entre grupos y una fila compacta para BBB. `residential-concept.webp` recupera la casa generada de la propuesta anterior; reemplaza la foto de exterior señalada por el usuario y mantiene su clasificación de concepto en la procedencia.
