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
- `src/components/`: navegación, formulario de demostración y videos.
- `src/scripts/main.js`: interacción del navegador y preferencias locales.
- `src/styles/global.css`: estilos, adaptación móvil y movimiento.
- `public/assets/`: imágenes, videos, logos y fuentes.

La procedencia y las limitaciones del material visual se describen en [ASSET-PROVENANCE.md](ASSET-PROVENANCE.md). Los conceptos comerciales y los timelapses no representan obras terminadas de ACCP.

## Alcance de la demostración

El cuestionario permite probar los pasos, sus validaciones y la confirmación final. No envía consultas, no sube adjuntos y no conserva datos de contacto. Use datos de ejemplo. Las preferencias de cookies se guardan localmente en el navegador; no activan Google Analytics ni publicidad.

La demo incluye enlaces de llamada y WhatsApp que pueden abrir aplicaciones externas. La privacidad, los términos y los controles de consentimiento son propuestas para revisión. Antes de operar el servicio real deben adaptarse a los proveedores y tratamientos de datos que se contraten.

El video comercial es provisional: conserva una marca visible de HeyGen y presenta limitaciones de resolución y acabado de la cubierta. Debe sustituirse por un recurso de producción aceptado antes del lanzamiento definitivo. El video residencial también es una visualización conceptual.

El backend de formularios, la verificación anti-spam, los correos, la conservación de leads y consentimientos, la analítica real y el CRM quedan para las etapas posteriores. La demo solicita a los buscadores que no la indexen. La revisión de accesibilidad y SEO de esta propuesta no certifica cumplimiento legal ni posiciones en buscadores.

## Publicación de la propuesta

La URL configurada para GitHub Pages es:

<https://eugenioleal117.github.io/ACCP-Construction-Website/>

El workflow `.github/workflows/deploy.yml` compila y publica al recibir cambios en `main`; también admite ejecución manual. En el repositorio, configure **Settings → Pages → Source → GitHub Actions**. El flujo sigue la [guía oficial de Astro para GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) y fija Node 24 y pnpm 11.25.0.

Esta fase utiliza la dirección de GitHub Pages. La migración del dominio de ACCP y la contratación de servicios de producción se realizarán después de la aprobación. Los documentos internos, las credenciales y los datos de clientes permanecen fuera del repositorio público.

## Siguientes decisiones

Después de aprobar el diseño definitivo en GitHub se presentarán el listado final de servicios a contratar y la cotización actualizada en USD. El CRM propio corresponde a la fase dos. Los casos de proyectos se incorporarán cuando se disponga de documentación y autorizaciones para publicarlos.
