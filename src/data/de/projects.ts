export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: 'PTIFF',
    description:
      'Ein offener, abwärtskompatibler Bildstandard für die Planetologie. Kapselt orbital-geometrische Metadaten (SPICE, Kameramodelle) und physikalische Zusatzraster direkt im TIFF/BigTIFF-Container — zusammen mit der C++23-Referenzbibliothek libptiff.',
    tags: ['C++23', 'TIFF/BigTIFF', 'Planetarer Datenstandard'],
    url: 'https://github.com/afeldman/ptiff',
  },
  {
    title: 'luna-data-mare',
    description:
      'Eine ereignisgetriebene Open-Source-Microservice-Plattform, die Ingestion, Speicherung und raumbezogene Abfrage planetarer Fernerkundungsdaten automatisiert. Plugin-basiert für Mond, Mars und Merkur (Go + Python), koordiniert über Redpanda, mit dem Browser-Client luna-data-telescope.',
    tags: ['Go', 'Python', 'Microservices', 'Kubernetes'],
    url: 'https://github.com/afeldman/luna-data-mare',
  },
  {
    title: 'Phobos',
    description:
      'Eine reproduzierbare Bootstrap-Plattform für Single-Node-Kubernetes (k3s) auf ARM-Hardware. Stellt sieben Infrastrukturdienste über eine Helm-Chart-Kette bereit — lokale Entwicklungsbasis für luna-data-mare und Vorstufe zur Solar-GitOps-Plattform.',
    tags: ['Kubernetes', 'k3s', 'Helm', 'Raspberry Pi'],
    url: 'https://github.com/afeldman/phobos',
  },
  {
    title: 'sfs',
    description:
      'Ein vollständig differentiierbares Shape-from-Shading-Framework in JAX. Optimiert Höhenfelder direkt mit einem differentiierbaren Hapke-Reflektanzmodell und bindet LOLA-DEMs als geometrischen Prior ein — verbessert die Mondtopographie-Rekonstruktion aus einzelnen LRO-NAC-Bildern.',
    tags: ['JAX', 'Differentiable Physics', 'Shape-from-Shading', 'Planetenwissenschaft'],
    url: 'https://github.com/afeldman/hapke-sfs',
  },
];
