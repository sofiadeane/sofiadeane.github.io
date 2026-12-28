// Los datos de Sofía, iguales en todas las skins. El mensaje de cada una está en skins.ts.

interface ContactLink {
  label: string;
  detail: string;
  href: string;
}

interface Profile {
  name: string;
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
  intro: {
    lead: "Creo sistemas con sentido, pensados desde quienes los usan.",
    detail:
      "Mi nombre es Sofía María Deane, tengo 26 años, estudio Ingeniería en Sistemas en la UTN FRBA y me especializo en desarrollo web e ingeniería de datos.",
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
