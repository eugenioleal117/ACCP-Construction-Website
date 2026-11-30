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

<!-- impeccable:design-map -->
Name: ACCP Construction
Colors: primary: midnight #0e2233; secondary: burgundy #8a3444; neutral: limestone #d8cbb7; primary: blue #284f6b; secondary: action-hover #712838; neutral: ivory #f4f1ea; neutral: white #fff (+6 more in the sidecar)
Fonts: Barlow (display, headline, title); Inter (body, label, action, lead)
Spacing: gutter clamp(24px,4.6vw,80px), gutter-mobile 23px, section clamp(70px,7.5vw,112px), section-mobile 64px
Radius: control 3px, field 2px, circle 50%
North Star: "Fachada abierta"
Rules:
- The The Brand Palette Rule Rule. Conserve los cinco colores de marca y los auxiliares de lectura existentes.
- The The Two-Family Rule Rule. Use Barlow para los títulos e Inter para lectura y controles.
- The The Tonal Depth Rule Rule. Mantenga plano el contenido ordinario.
Don't:
- Don't introduzca naranja, efectos sobre el logotipo o una identidad distinta.
- Don't añada sombras a todas las filas ni convierta el catálogo en tarjetas redondeadas.
- Don't oculte contenido de forma permanente para preparar una animación.
- Don't dependa del hover para comunicar una acción o revelar información necesaria.
- Don't convierta esta extracción en una aprobación visual, de los socios o de cumplimiento de accesibilidad.
Do:
- Do conserve los SVG oficiales de Fachada abierta y el literal Build with Precision.
- Do conserve CONSTRUCTION en la cabecera a cualquier ancho, el símbolo oficial con su mínimo de 48 px y las firmas SVG de menú y pie.
- Do conserve las parejas de texto/fondo y el foco visible en superficies claras y oscuras.
- Do compruebe ambas lenguas en los mismos anchos, sin recortar títulos o etiquetas.
- Do mantenga los tres fondos de video sin controles visibles, las flechas de los carruseles y el comportamiento de movimiento reducido.
- Do conserve el contraste fijo por página y persista las preferencias de cookies solo con Necesarias aceptada.
- Do diferencie imágenes conceptuales de obras documentadas en el contenido que las acompaña.
Map: src/styles/global.css
Map: src/styles/themes.css
Map: ASSET-PROVENANCE.md
Map: qa/founders-trust-evidence.md
Full: .impeccable/design-full.md (read a section when you need its detail)
