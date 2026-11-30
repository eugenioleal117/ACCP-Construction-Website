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

La identidad Fachada abierta se expresa mediante planos de Midnight y Structural Blue, superficies claras de Ivory y Limestone y acentos Burgundy para las acciones. Los títulos condensados dan escala a la arquitectura; Inter organiza las explicaciones y los controles. Las fotografías ocupan campos amplios y el contenido de servicios se ordena mediante filas y separadores.

El sistema utiliza esquinas casi rectas, iconos de trazo fino y profundidad concentrada en las imágenes y los elementos flotantes. El movimiento acompaña el acceso a contenido o confirma una interacción. Las entradas de título y los desplazamientos de imágenes respetan movimiento reducido; el contenido permanece visible sin depender de la animación.

Estado de esta captura: implementación de demostración extraída del CSS y los componentes, con revisión visual posterior pendiente y sin aprobación atribuida a los socios. Los colores auxiliares describen la interfaz existente. Las rampas tonales del sidecar son muestras derivadas para el visor, no nuevas tintas autorizadas ni cambios aplicados al sitio.

**Key Characteristics:**

- Contraste entre superficies arquitectónicas oscuras y zonas claras de lectura.
- Barlow Condensed para títulos e Inter para texto y controles.
- Filas editoriales con separadores finos y fotografías sin marcos ornamentales.
- Acciones Burgundy y foco visible que cambia según el fondo.
- Composición adaptable con controles nativos y movimiento reducido.

La autoridad visual es el manual y el contrato existente de la superficie. La extracción utiliza `src/styles/global.css`, los componentes Astro y `src/scripts/main.js`. No sustituye la revisión del resultado renderizado.

## Colors

Los azules estructurales y los neutros minerales sostienen la interfaz; Burgundy identifica las acciones.

### Primary

- **Structural Blue** (`colors.blue`): inicio del cuestionario, barras de video y progreso seleccionado.
- **Midnight** (`colors.midnight`): fondo oscuro, cabecera y menú; también texto de los campos claros.

### Secondary

- **Burgundy** (`colors.burgundy`): acciones, selección de texto y foco sobre fondos claros.
- **Tono de hover de acción** (`colors.action-hover`): variación existente del botón principal, limitada a hover con puntero fino.

### Neutral

- **Ivory y Limestone** (`colors.ivory`, `colors.limestone`): lectura clara, paneles y contraste sobre fondos oscuros.
- **White e Ink** (`colors.white`, `colors.ink`): fondo de campos y texto en superficies claras.
- **Texto secundario** (`colors.muted-dark`, `colors.muted-light`): explicaciones de menor jerarquía según el tema.
- **Separadores** (`colors.line-dark`, `colors.line-light`): bordes translúcidos; algunos paneles locales ajustan su opacidad.
- **Midnight del pie** (`colors.footer-midnight`): campo continuo del footer.

**The The Brand Palette Rule Rule.** Conserve los cinco colores de marca y los auxiliares de lectura existentes. No añada un acento naranja ni recoloree el logotipo.

## Typography

**Display Font:** Barlow Condensed 600, cargada con el alias Barlow y respaldo Arial Narrow, Arial y sans-serif.

**Body Font:** Inter, con respaldo Arial y sans-serif. Las fuentes locales utilizan `font-display: swap`.

Los títulos son condensados y compactos; los párrafos se alinean a la izquierda. El código utiliza Inter 400 para lectura, 500 en etiquetas y enlaces, y 600 en algunos controles. Este último peso describe la implementación, no una revisión del manual.

### Hierarchy

- **Display:** `typography.display`, títulos de página.
- **Headline:** `typography.headline`, encabezados de sección.
- **Title:** `typography.title`, encabezados de grupos y sectores.
- **Body:** `typography.body`, lectura principal; ancho general de párrafo limitado a (72ch).
- **Label:** `typography.label`, etiquetas del cuestionario.
- **Action:** `typography.action`, botón principal.
- **Lead:** `typography.lead`, frases de entrada.

La portada tiene una variación propia (`clamp(4rem,7.3vw,6rem)`, interlineado .93), con regla móvil (`clamp(63px,15.4vw,88px)`). Estas medidas no se aplican a todos los títulos. El texto de entrada de los campos conserva (16px); etiquetas y textos auxiliares pueden ser menores.

**The The Two-Family Rule Rule.** Use Barlow para los títulos e Inter para lectura y controles. El nombre Barlow del CSS carga el archivo de Barlow Condensed; no lo sustituya por otra familia.

## Layout

El contenedor compartido combina un máximo de (1320px) con márgenes fluidos definidos por `spacing.gutter`. La separación vertical repetida corresponde a `spacing.section`. Hasta (650px) se utilizan sus variantes móviles.

Los pares de texto usan dos columnas; los sectores comerciales forman una cuadrícula de tres. La portada tiene una composición propia: texto y comienzo de consulta, seguidos de entradas fotográficas en proporción (3:2). Esa composición pertenece a la portada y no se convierte en una regla para todas las páginas.

- **Desde 1500px:** alineación de las entradas fotográficas con el contenedor.
- **Hasta 1100px:** separaciones menores y cabecera y cuestionario más compactos.
- **Hasta 900px:** diálogo de navegación en lugar del menú horizontal y su CTA; cuestionario en una columna.
- **Hasta 650px:** contenido, sectores y campos apilados; la descripción de servicio pasa debajo del nombre y conserva la flecha al lado.

La cabecera mide (112px) en escritorio, (80px) hasta 900px y (74px) hasta 650px. El footer pasa de cuatro columnas a tres y luego dos. Las capas flotantes respetan el espacio seguro inferior. El desplazamiento reserva (100px) al pie y (300px) con el aviso de cookies visible.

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

El foco utiliza contorno de (3px), separado (5px): Limestone sobre oscuro y Burgundy sobre claro, cuestionario y avisos. Los controles de icono carecen de fondo y tienen un objetivo mínimo de (44 × 44px), sin hover decorativo propio.

### Navigation and identity

La navegación horizontal marca la página actual con una línea Burgundy. En la portada, la cabecera es transparente y absoluta sobre el video desde el borde superior, sin rectángulo sólido ni separador inferior. El sombreado superior del film mantiene el contraste del logo y los enlaces. Las otras páginas conservan sus cabeceras. El menú móvil es un diálogo lateral Midnight con nombre accesible, enlaces Barlow, cierre y teléfono. Su comportamiento nativo y apoyo JavaScript permiten cerrar y restaurar el foco; queda pendiente la verificación visual y de teclado.

La firma horizontal oficial mide (240px) en cabecera de escritorio, menú y pie. Hasta (900px), la cabecera utiliza el monograma completo oficial de (64 × 64px), oscuro o Ivory según el fondo. Se conservan los mínimos del manual: (240px) para la horizontal y (48px) para el monograma completo. No se utiliza el corte Small a ese tamaño. La comprobación del espacio de protección (1 X desde la tinta visible) sobre el resultado renderizado sigue pendiente.

### Service rows and catalog filters

La fila enlaza nombre, explicación y flecha mediante separadores, sin sombra. El nombre responde al hover con Limestone en oscuro y Burgundy en claro. La presentación móvil reorganiza los elementos sin eliminar la explicación.

Los filtros tienen contorno y baja curvatura. La selección invierte a Ivory con texto Midnight y se comunica con `aria-pressed`. Los fragmentos del sidecar muestran sus estados; el filtrado y el recuento pertenecen al comportamiento de la aplicación.

### Inquiry fields and category choices

El panel Ivory organiza tres pasos con títulos que reciben el foco y progreso circular. Los campos son blancos, con borde gris y etiqueta superior. Los errores se agrupan en un bloque Burgundy; los campos afectados reciben `aria-invalid`, sin inventar otro borde de error.

Las categorías utilizan radios nativos. Su selección aplica un campo azul grisáceo local y borde Structural Blue. Las casillas de privacidad y marketing comienzan sin seleccionar. El recorrido pertenece al demo y no realiza envíos.

El primer paso de la portada conserva su superficie Structural Blue, con un ancho de escritorio de (430px) y padding de (32px). La región “Southwest Florida” se sitúa debajo del cuadro del cuestionario. El ancho y los espacios se ajustan en pantallas estrechas; el formulario se apila debajo del eslogan en móvil.

### Films and floating layers

Las dos películas de categoría tienen una barra Structural Blue y un control con etiqueta dinámica de reproducir o pausar, sin `aria-pressed`. La portada incorpora un tercer timelapse comercial independiente, en una superficie de mayor altura con recorte `cover`, capa Midnight de contraste y control de reproducción abajo a la izquierda. El film se extiende detrás de la cabecera transparente. Su altura y el espacio superior del contenido incluyen la altura de navegación para que el eslogan y el cuestionario no queden ocultos. El script considera visibilidad, ahorro de datos y movimiento reducido para la reproducción automática; conserva el control explícito del usuario. Las películas de categoría utilizan `object-fit: contain` en móvil; el fondo de portada conserva `cover`.

Las entradas Comercial y Residencial comparten ancho, altura, padding y alineación central. La fila usa dos columnas iguales (50/50); en móvil se apila y mantiene la misma altura para ambos paneles. El 60/40 corresponde a la prioridad comercial del negocio, no a las dimensiones de estas entradas. Los textos aprobados y los enlaces a cada categoría permanecen.

El grupo de contacto flota a la derecha y se ensancha en móvil. Se oculta mientras aparece el aviso de cookies. Aviso y preferencias comparten superficie Ivory, botones principales y secundarios y un acceso posterior para cambiar la decisión.

### Motion

Web Animations API e IntersectionObserver ejecutan las entradas de título con duración de (720ms) y escalonamiento de (90ms) por línea. En la portada, cada una de las dos líneas interiores (`data-line`) tiene un envoltorio (`line-mask`) con `overflow: hidden`; la línea se desplaza desde (100px) dentro de esa máscara. Los demás encabezados utilizan (28px). Los bloques que entran después de cargar utilizan (24px); los ya visibles no reciben ese efecto. Las imágenes responden al hover con escala (1.04).

Los fondos de Comercial y Residencial alternan tres imágenes por categoría con una disolvencia de (1000ms), a intervalos de (6000ms) en ambos paneles. Los textos no se desplazan ni cambian con la imagen. Las flechas de imagen anterior y siguiente son botones nativos separados del enlace de navegación; no hay botón de pausa en los carruseles. El puntero sobre un panel no suspende la rotación; el foco visible de teclado puede suspenderla mientras se opera el control. Solo se muestra una nueva foto después de cargarla. El video y las secuencias automáticas se detienen fuera de pantalla o con la pestaña oculta. Las preferencias de movimiento reducido y ahorro de datos desactivan la rotación automática; las flechas permiten cambiar de imagen manualmente. El hero conserva su control de reproducir o pausar.

Con movimiento reducido se omiten las entradas JavaScript, se neutraliza el movimiento de imagen y se reducen las transiciones CSS. El contenido permanece visible sin estas APIs. `extensions.motion` conserva curvas y duraciones; esta documentación no atribuye una biblioteca React al código actual.

## Do's and Don'ts

### Do:

- Do conserve los SVG oficiales de Fachada abierta y el literal Build with Precision.
- Do mantenga la firma horizontal a 240 px y el monograma completo móvil a 64 px, con el espacio de protección de la marca.
- Do conserve las parejas de texto/fondo y el foco visible en superficies claras y oscuras.
- Do compruebe ambas lenguas en los mismos anchos, sin recortar títulos o etiquetas.
- Do conserve los controles de reproducción de los videos, las flechas de los carruseles y el comportamiento de movimiento reducido.
- Do diferencie imágenes conceptuales de obras documentadas en el contenido que las acompaña.

### Don't:

- Don't introduzca naranja, efectos sobre el logotipo o una identidad distinta.
- Don't añada sombras a todas las filas ni convierta el catálogo en tarjetas redondeadas.
- Don't oculte contenido de forma permanente para preparar una animación.
- Don't dependa del hover para comunicar una acción o revelar información necesaria.
- Don't convierta esta extracción en una aprobación visual, de los socios o de cumplimiento de accesibilidad.
