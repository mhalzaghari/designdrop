export interface FontPairing {
  id: string;
  label: string;
  heading: string;
  body: string;
  mono: string;
}

export const fontPairings: FontPairing[] = [
  {
    id: 'inter-system',
    label: 'Inter + System UI',
    heading: 'Inter',
    body: 'Inter',
    mono: 'JetBrains Mono',
  },
  {
    id: 'inter-source',
    label: 'Inter + Source Sans',
    heading: 'Inter',
    body: 'Source Sans 3',
    mono: 'Source Code Pro',
  },
  {
    id: 'poppins-inter',
    label: 'Poppins + Inter',
    heading: 'Poppins',
    body: 'Inter',
    mono: 'Fira Code',
  },
  {
    id: 'dm-sans',
    label: 'DM Sans + DM Sans',
    heading: 'DM Sans',
    body: 'DM Sans',
    mono: 'DM Mono',
  },
  {
    id: 'space-grotesk',
    label: 'Space Grotesk + Work Sans',
    heading: 'Space Grotesk',
    body: 'Work Sans',
    mono: 'Space Mono',
  },
  {
    id: 'plus-jakarta',
    label: 'Plus Jakarta Sans',
    heading: 'Plus Jakarta Sans',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
  },
  {
    id: 'playfair-lato',
    label: 'Playfair Display + Lato',
    heading: 'Playfair Display',
    body: 'Lato',
    mono: 'Fira Code',
  },
  {
    id: 'sora-inter',
    label: 'Sora + Inter',
    heading: 'Sora',
    body: 'Inter',
    mono: 'JetBrains Mono',
  },
  {
    id: 'outfit',
    label: 'Outfit + Outfit',
    heading: 'Outfit',
    body: 'Outfit',
    mono: 'Fira Code',
  },
  {
    id: 'ibm-plex',
    label: 'IBM Plex Sans',
    heading: 'IBM Plex Sans',
    body: 'IBM Plex Sans',
    mono: 'IBM Plex Mono',
  },
  {
    id: 'raleway-nunito',
    label: 'Raleway + Nunito',
    heading: 'Raleway',
    body: 'Nunito',
    mono: 'Fira Code',
  },
  {
    id: 'manrope',
    label: 'Manrope + Manrope',
    heading: 'Manrope',
    body: 'Manrope',
    mono: 'JetBrains Mono',
  },
];

export function getAllFontFamilies(): string[] {
  const fonts = new Set<string>();
  for (const pairing of fontPairings) {
    fonts.add(pairing.heading);
    fonts.add(pairing.body);
    fonts.add(pairing.mono);
  }
  return Array.from(fonts);
}
