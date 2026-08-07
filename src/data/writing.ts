export interface WritingPreview {
  title: string;
  description: string;
  url: string;
}

// Wird befüllt, sobald die Paper publiziert sind (DOIs/öffentliche URLs folgen
// nach Veröffentlichung). Die Einträge unten spiegeln die vier Dissertation-Paper
// aus documents/paper/ wider; die URL-Felder sind bis zur Publikation Platzhalter.
export const writingPreview: WritingPreview[] = [
  {
    title: 'PTIFF — Planetary TIFF',
    description:
      'Ein offener, abwärtskompatibler Bildstandard für die Planetologie, der orbital-geometrische Metadaten und physikalische Zusatzraster direkt im TIFF/BigTIFF-Container kapselt.',
    url: '/publications',
  },
  {
    title: 'luna-data-mare',
    description:
      'Ereignisgetriebene Open-Source-Plattform für die automatische Ingestion, Speicherung und raumbezogene Abfrage planetarer Fernerkundungsdaten über mehrere Himmelskörper.',
    url: '/publications',
  },
  {
    title: 'Phobos',
    description:
      'Reproduzierbare Single-Node-Kubernetes-Bootstrap-Plattform (k3s) auf ARM-Hardware für die Entwicklung cloud-nativer planetary-science-Software.',
    url: '/publications',
  },
  {
    title: 'Differentiable Hapke Shape-from-Shading',
    description:
      'Ein vollständig differentiierbares Shape-from-Shading-Framework in JAX zur präzisen Mondtopographie-Rekonstruktion aus einzelnen LRO-NAC-Bildern.',
    url: '/publications',
  },
];
