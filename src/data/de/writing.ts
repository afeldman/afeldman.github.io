export interface WritingPreview {
  title: string;
  description: string;
  url: string;
}

export const writingPreview: WritingPreview[] = [
  {
    title: 'PTIFF — Planetary TIFF',
    description:
      'Ein offener, abwärtskompatibler Bildstandard für die Planetologie, der orbital-geometrische Metadaten und physikalische Zusatzraster direkt im TIFF/BigTIFF-Container kapselt.',
    url: '/de/publications',
  },
  {
    title: 'luna-data-mare',
    description:
      'Eine ereignisgetriebene Open-Source-Plattform für die automatische Ingestion, Speicherung und raumbezogene Abfrage planetarer Fernerkundungsdaten über mehrere Himmelskörper.',
    url: '/de/publications',
  },
  {
    title: 'Phobos',
    description:
      'Eine reproduzierbare Single-Node-Kubernetes-Bootstrap-Plattform (k3s) auf ARM-Hardware für die Entwicklung Cloud-nativer planetarenwissenschaftlicher Software.',
    url: '/de/publications',
  },
  {
    title: 'Differentiables Hapke-Shape-from-Shading',
    description:
      'Ein vollständig differentiierbares Shape-from-Shading-Framework in JAX zur präzisen Mondtopographie-Rekonstruktion aus einzelnen LRO-NAC-Bildern.',
    url: '/de/publications',
  },
];
