// Mira dónde quedó dibujado el pez.
import type { Locator, Page } from "@playwright/test";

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
export function coveredText(page: Page, fish: Box, area = "main") {
  return page.evaluate(
    ({ fish, area }) => {
      const words = document.createTreeWalker(document.querySelector(area)!, NodeFilter.SHOW_TEXT);
      let covered = 0;
      while (words.nextNode()) {
        // Lo que está en un desplegable cerrado no se ve, pero igual tiene medidas.
        if (!words.currentNode.parentElement!.checkVisibility()) continue;
        const range = document.createRange();
        range.selectNodeContents(words.currentNode);
        for (const line of range.getClientRects()) {
          const width = Math.min(line.right, fish.right) - Math.max(line.left, fish.left);
          const height = Math.min(line.bottom, fish.bottom) - Math.max(line.top, fish.top);
          if (width > 0 && height > 0) covered += width * height;
        }
      }
      return covered / ((fish.right - fish.left) * (fish.bottom - fish.top));
    },
    { fish, area },
  );
}

/** Cuántos píxeles verdes se ven en ese lugar de la página, con todo lo que haya encima. */
export async function greenPixels(page: Page, place: Locator) {
  const image = (await place.screenshot()).toString("base64");
  return page.evaluate(async (image) => {
    const picture = new Image();
    picture.src = `data:image/png;base64,${image}`;
    await picture.decode();
    const canvas = document.createElement("canvas");
    canvas.width = picture.width;
    canvas.height = picture.height;
    const context = canvas.getContext("2d")!;
    context.drawImage(picture, 0, 0);
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    let green = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 1] > 200 && data[i + 2] < 100) green++;
    }
    return green;
  }, image);
}
