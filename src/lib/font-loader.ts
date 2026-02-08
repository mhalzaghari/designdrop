const loadedFonts = new Set<string>();

export function loadFont(fontFamily: string, weights: number[] = [400, 500, 600, 700, 800]) {
  if (loadedFonts.has(fontFamily)) return;
  loadedFonts.add(fontFamily);

  const weightsStr = weights.join(';');
  const link = document.createElement('link');
  link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, '+')}:wght@${weightsStr}&display=swap`;
  link.rel = 'stylesheet';
  document.head.appendChild(link);
}

export function loadFonts(fonts: string[]) {
  fonts.forEach((font) => loadFont(font));
}
