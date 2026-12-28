// Las secciones del menú. Cada ícono es un dibujo de líneas en un cuadrado de 24 × 24.
import { aboutPage } from "./about";
import { dashboardPage } from "./dashboard/page";
import { projectsPage } from "./projects";

export const sections = [
  {
    name: "Inicio",
    path: "", // la portada
    icon: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  },
  {
    name: projectsPage.title,
    path: projectsPage.path,
    icon: "M5 8h4.2a2.4 2.4 0 1 1 3.6 0H17v4.2a2.4 2.4 0 1 1 0 3.6V20H5v-4.2a2.4 2.4 0 1 0 0-3.6z", // una pieza de rompecabezas,
  },
  {
    name: dashboardPage.title,
    path: dashboardPage.path,
    icon: "M4 4v16h16M8.5 16.5v-4M12.75 16.5v-9M17 16.5V11", // un gráfico de barras
  },
  {
    name: aboutPage.title,
    path: aboutPage.path,
    icon: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20.5c.6-4 3.6-6 7.5-6s6.9 2 7.5 6",
  },
  {
    name: "Contacto",
    path: "#contacto", // está al final de todas las páginas: no hace falta cambiar de página
    icon: "M3.5 5.5h17v13h-17zM3.5 6.5 12 13l8.5-6.5",
  },
];

/** El dibujo de la varita, que cambia el estilo. */
export const wand = "M4 20 14 10M17 2.5v5M14.5 5h5M20 11.5v4M18 13.5h4M8 3.5v4M6 5.5h4";
