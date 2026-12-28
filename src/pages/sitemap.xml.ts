// El mapa de la web, para que los buscadores encuentren todas las páginas. Lleva solo la
// dirección principal de cada una (mainAddress), en los dos idiomas.
import type { APIRoute } from "astro";
import { aboutPage } from "../data/about";
import { areas } from "../data/areas";
import { dashboardPage } from "../data/dashboard/page";
import { details } from "../data/details";
import { languages } from "../data/languages";
import { detailPath, projectsPage } from "../data/projects";
import { mainAddress } from "../data/skins";

const pages = [projectsPage, ...areas, dashboardPage, aboutPage].map(({ path }) => path);
const addresses = ["", ...pages, ...Object.keys(details).map(detailPath)].map(mainAddress);

export const GET: APIRoute = ({ site }) => {
  const urls = addresses.flatMap((address) => {
    const versions = Object.entries(languages).map(([language, { prefix }]) => ({
      language,
      href: new URL(prefix + address, site).href,
    }));
    const links = versions.map(
      ({ language, href }) => `<xhtml:link rel="alternate" hreflang="${language}" href="${href}"/>`,
    );
    return versions.map(({ href }) => `<url><loc>${href}</loc>${links.join("")}</url>`);
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
