// Las piezas del detalle de un proyecto. Cada proyecto tiene su archivo en esta carpeta.
import type { Diagram, Piece } from "../../charts/diagram";
import type { Link, ProjectImage } from "../projects";

/** Una decisión de diseño: qué se eligió, en lugar de qué y por qué. */
export interface Decision {
  title: string;
  instead: string;
  why: string;
  evidence?: Link;
}

/** Un lugar de un diagrama: "clases", "despliegue" o un paquete, "donaciones/P_ALG". */
export interface Spot {
  sheet: string;
  name: string; // la clase o la caja que se señala
}

/** Un paso del recorrido: qué hice ahí y qué se decidió. */
interface Step {
  title: string;
  did: string;
  evidence?: Link[];
  decisions: Decision[];
  image?: ProjectImage; // si no hay, se ve la parte del diagrama
  spot?: Spot;
}

/** Un servicio con su propio diagrama de clases, separado en paquetes. */
interface Service {
  id: string; // el archivo en data/diagrams/donatrack/
  name: string;
}

/** Un diagrama que ya estaba dibujado: se muestra tal cual. */
export interface Original {
  file: string; // en src/assets/projects/
  width: number;
  height: number;
  alt: string;
  pieces: Piece[]; // lo que dice, en palabras
}

/** Un diagrama: su título, qué mirar en él y el dibujo, el original o los servicios. */
export interface DiagramSection {
  title: string;
  lead: string;
  drawing?: Diagram;
  original?: Original;
  services?: Service[]; // el primero es el que se ve al entrar
  source?: Link; // de dónde sale
}

export interface Detail {
  video?: { id: string; label: string; poster: string }; // de YouTube, y una captura
  screens?: ProjectImage[]; // las de la galería, además de las del proyecto
  summary: { does: string; did: string }; // qué hace y, a grandes rasgos, qué hice yo
  journey: { title: string; lead: string; steps: Step[] };
  decisions?: { title: string; list: Decision[] }; // las que no entraron en el recorrido
  classes: DiagramSection;
  deployment: DiagramSection;
}
