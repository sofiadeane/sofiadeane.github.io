// Mira dónde quedó dibujado el pez.
import type { Page } from "@playwright/test";

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** El rectángulo que ocupa el pez en la ventana, en píxeles. */
export function fishBox(page: Page) {
  return page.evaluate(async () => {
    const canvas = document.querySelector<HTMLCanvasElement>("[data-swimmer]")!;
    const copy = document.createElement("canvas");
    copy.width = innerWidth;
    copy.height = innerHeight;
    const context = copy.getContext("2d")!;

    // La imagen 3D solo se puede leer en el mismo cuadro en que se dibuja.
    await new Promise(requestAnimationFrame);
    context.drawImage(canvas, 0, 0, copy.width, copy.height);

    const { data } = context.getImageData(0, 0, copy.width, copy.height);
    const box = { left: Infinity, top: Infinity, right: 0, bottom: 0 };
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 200) continue; // transparente
      const pixel = (i - 3) / 4;
      const [x, y] = [pixel % copy.width, Math.floor(pixel / copy.width)];
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y);
    }
    return box;
  });
}

/** Qué parte del rectángulo del pez queda detrás de renglones de texto, de 0 a 1. */
export function coveredText(page: Page, fish: Box) {
  return page.evaluate((fish) => {
    const words = document.createTreeWalker(document.querySelector("main")!, NodeFilter.SHOW_TEXT);
    let covered = 0;
    while (words.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(words.currentNode);
      for (const line of range.getClientRects()) {
        const width = Math.min(line.right, fish.right) - Math.max(line.left, fish.left);
        const height = Math.min(line.bottom, fish.bottom) - Math.max(line.top, fish.top);
        if (width > 0 && height > 0) covered += width * height;
      }
    }
    return covered / ((fish.right - fish.left) * (fish.bottom - fish.top));
  }, fish);
}
