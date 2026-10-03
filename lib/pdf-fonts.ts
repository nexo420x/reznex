"use client";

import { Font } from "@react-pdf/renderer";

let fontsPromise: Promise<void> | null = null;

async function fontAsDataUrl(path: string): Promise<string> {
  const response = await fetch(path, {
    credentials: "same-origin",
    cache: "force-cache",
  });
  if (!response.ok) {
    throw new Error(`PDF font request failed (${response.status}): ${path}`);
  }

  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }

  return `data:font/ttf;base64,${btoa(binary)}`;
}

export function ensurePdfFonts(): Promise<void> {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      fontAsDataUrl("/portfolio-roboto-regular.ttf"),
      fontAsDataUrl("/portfolio-roboto-bold.ttf"),
      fontAsDataUrl("/fonts/segoeui.ttf"),
      fontAsDataUrl("/fonts/segoeuib.ttf"),
    ])
      .then(([robotoRegular, robotoBold, segoeRegular, segoeBold]) => {
        Font.register({
          family: "Roboto",
          fonts: [
            { src: robotoRegular, fontWeight: "normal" },
            { src: robotoBold, fontWeight: "bold" },
          ],
        });
        Font.register({
          family: "ReznexSans",
          fonts: [
            { src: segoeRegular, fontWeight: 400 },
            { src: segoeBold, fontWeight: 700 },
          ],
        });
      })
      .catch((error) => {
        console.error("Custom PDF fonts unavailable; using PDF standard fonts.", error);
        Font.register({
          family: "Roboto",
          fonts: [
            { src: "Helvetica", fontWeight: "normal" },
            { src: "Helvetica-Bold", fontWeight: "bold" },
          ],
        });
        Font.register({
          family: "ReznexSans",
          fonts: [
            { src: "Helvetica", fontWeight: 400 },
            { src: "Helvetica-Bold", fontWeight: 700 },
          ],
        });
      });
  }

  return fontsPromise;
}
