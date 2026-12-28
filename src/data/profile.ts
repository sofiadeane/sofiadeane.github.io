// Los datos de Sofía, iguales en todas las skins.

interface ContactLink {
  label: string;
  detail: string;
  href: string;
}

interface Profile {
  name: string;
  message: string; // el título de la portada
  highlight: string; // lo que se marca del título con resaltador
  headline: string; // en una línea: qué estudia y qué hace
  availability: string; // qué busca, para los buscadores y al compartir la web
  badge: string; // lo mismo en dos palabras: la estrella de las portadas
  intro: {
    lead: string; // lo primero que se lee
    detail: string;
    highlights: string[]; // lo que se marca con resaltador
  };
  search: string; // qué busca, para el cierre
  links: ContactLink[];
}

export const profile: Profile = {
  name: "Sofía María Deane",
  message: "Datos, software y diseño para que lo complejo se vuelva simple.",
  highlight: "se vuelva simple",
  headline:
    "Estudiante de Ingeniería en Sistemas (UTN) · Desarrolladora full stack con base en datos y UX",
  availability: "Busco pasantía o primer empleo",
  badge: "Busco empleo",
  intro: {
    lead: "Creo sistemas con sentido, pensados desde quienes los usan.",
    detail: "Tengo 26 años, hago desarrollo web y me estoy formando en ingeniería de datos.",
    highlights: ["desarrollo web", "ingeniería de datos"],
  },
  search: "Busco una pasantía o mi primer trabajo en sistemas, en desarrollo, datos o UX/UI.",
  links: [
    {
      label: "GitHub",
      detail: "sofiadeane",
      href: "https://github.com/sofiadeane",
    },
    {
      label: "LinkedIn",
      detail: "sofia-maria-deane",
      href: "https://www.linkedin.com/in/sofia-maria-deane-5a7285275/",
    },
    {
      label: "Correo",
      detail: "sofiamariadeane@gmail.com",
      href: "mailto:sofiamariadeane@gmail.com",
    },
  ],
};
