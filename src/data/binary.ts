// El código binario del logo minimalista, que Sofía escribió con ceros y unos.
const phrase = "no functionality without design";

/** Pasa cada letra a su número en binario, con ocho cifras. */
export const toBinary = (text: string) =>
  [...text].map((letter) => letter.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");

export const binary = toBinary(phrase);
