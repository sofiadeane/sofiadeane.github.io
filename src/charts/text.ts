// Cuánto mide un texto en un diagrama, sin tener que dibujarlo. Los diagramas usan Arial o
// una letra con sus mismas medidas: así un texto que entra en su caja entra en todos lados.

/** Ancho de cada letra, en centésimos del tamaño: [normal, negrita]. */
const letters: [string, number, number][] = [
  ["'", 19, 24],
  ["ijl", 22, 28],
  [" ,./I\\íÍ", 28, 28],
  ["!:;[]ft|", 28, 34],
  ["()-`r·¡*{}", 39, 39],
  ['"^', 47, 59],
  ["Jcksvxyz", 50, 56],
  ["+<=>~−", 59, 59],
  ["#$0123456789_aeáé«»", 56, 56],
  ["?Lbdghnopquóúñü", 56, 62],
  ["FTZ¿", 62, 62],
  ["ABEKPSVXYÁÉ", 67, 73],
  ["&CDHNRUwÚÑ", 73, 78],
  ["GOQÓ", 78, 78],
  ["Mm%", 89, 89],
  ["W…→@", 102, 100],
];
const widths = new Map(
  letters.flatMap(([group, normal, bold]) =>
    [...group].map((letter) => [letter, [normal, bold]] as const),
  ),
);

export function widthOf(text: string, size: number, isBold = false) {
  const hundredths = [...text].map((letter) => (widths.get(letter) ?? [100, 100])[isBold ? 1 : 0]);
  return (hundredths.reduce((sum, width) => sum + width, 0) * size) / 100;
}

/** Junta las partes en renglones, tantas como entren en cada uno. */
function fill(parts: string[], limit: number, size: number, isBold: boolean) {
  const lines: string[] = [];
  for (const part of parts) {
    const longer = (lines.at(-1) ?? "") + part;
    if (lines.length > 0 && widthOf(longer.trimEnd(), size, isBold) <= limit) {
      lines[lines.length - 1] = longer;
    } else lines.push(part);
  }
  return lines.map((line) => line.trim());
}

/** Las palabras de un nombre: AlgoritmoAsignacion → Algoritmo, Asignacion. */
export const wordsOf = (name: string) =>
  name.split(/(?<=[\p{Ll}\d])(?=\p{Lu})|(?<=\p{Lu})(?=\p{Lu}\p{Ll})|(?<=[\s_-])/u);

export const wrapName = (name: string, limit: number, size: number) =>
  fill(wordsOf(name), limit, size, true);

/**
 * Un atributo o un método largo sigue abajo, después de una coma o de un ":". Si una parte
 * tampoco entra sola, se corta después de un paréntesis.
 */
export function wrapLine(text: string, limit: number, size: number) {
  const parts = text.split(/(?<=[,:] )/);
  const isLong = parts.some((part) => widthOf(part.trimEnd(), size) > limit);
  return fill(isLong ? text.split(/(?<=[,:] )|(?<=[(<])/) : parts, limit, size, false);
}
