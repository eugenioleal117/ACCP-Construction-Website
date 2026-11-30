import services from '../data/services.json';

export { services };
export const base = '/ACCP-Construction-Website/';
export const paths = {
  home: { en: '', es: 'es' },
  commercial: { en: 'commercial-construction', es: 'es/construccion-comercial' },
  residential: { en: 'residential-construction', es: 'es/construccion-residencial' },
  services: { en: 'services', es: 'es/servicios' },
  about: { en: 'about-accp', es: 'es/sobre-accp' },
  process: { en: 'our-process', es: 'es/nuestro-proceso' },
  areas: { en: 'service-areas', es: 'es/zonas-de-servicio' },
  faq: { en: 'faqs', es: 'es/preguntas-frecuentes' },
  inquiry: { en: 'project-inquiry', es: 'es/solicitar-cotizacion' },
  privacy: { en: 'privacy', es: 'es/privacidad' },
  terms: { en: 'terms', es: 'es/terminos' },
  cookies: { en: 'cookies', es: 'es/cookies' },
  declarations: { en: 'declarations', es: 'es/declaraciones' },
};
export function url(path = '') { return base + (path ? path.replace(/^\/+|\/+$/g, '') + '/' : ''); }
export function pageUrl(page, lang) { return url(paths[page][lang]); }
export function servicePath(service, lang) {
  const group = service.group === 'shared' ? 'services' : service.group;
  return `${paths[group][lang]}/${service.slug[lang]}`;
}
export function serviceUrl(service, lang) { return url(servicePath(service, lang)); }
export function getAllRoutes() {
  const routes = [];
  for (const lang of ['en', 'es']) {
    const other = lang === 'en' ? 'es' : 'en';
    for (const [page, route] of Object.entries(paths)) {
      routes.push({ params: { route: route[lang] || undefined }, props: { page, lang, alternate: url(route[other]) } });
    }
    for (const service of services) {
      routes.push({ params: { route: servicePath(service, lang) }, props: { page: 'service', lang, service, alternate: serviceUrl(service, other) } });
    }
  }
  return routes;
}
