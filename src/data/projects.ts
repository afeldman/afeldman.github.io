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
      'Offener, abwärtskompatibler Bildstandard für die Planetologie. Kapselt orbital-geometrische Metadaten (SPICE, Kameramodelle) und physikalische Zusatzraster direkt im TIFF/BigTIFF-Container — mit der C++23-Referenzbibliothek libptiff.',
    tags: ['C++23', 'TIFF/BigTIFF', 'Planetary Data Standard'],
    url: 'https://github.com/afeldman/ptiff',
  },
  {
    title: 'luna-data-mare',
    description:
      'Ereignisgetriebene Open-Source-Microservice-Plattform zur Automatisierung von Ingestion, Speicherung und räumlicher Abfrage planetarer Fernerkundungsdaten. Plugin-basiert für Mond, Mars und Merkur (Go + Python), koordiniert über Redpanda, mit dem Browser-Client luna-data-telescope.',
    tags: ['Go', 'Python', 'Microservices', 'Kubernetes'],
    url: 'https://github.com/afeldman/luna-data-mare',
  },
  {
    title: 'Phobos',
    description:
      'Reproduzierbare Bootstrap-Plattform für Single-Node-Kubernetes (k3s) auf ARM-Hardware. Stellt sieben Infrastrukturdienste über eine Helm-Chart-Kette bereit — lokale Entwicklungsbasis für luna-data-mare und Vorstufe zur GitOps-Plattform Solar.',
    tags: ['Kubernetes', 'k3s', 'Helm', 'Raspberry Pi'],
    url: 'https://github.com/afeldman/phobos',
  },
  {
    title: 'sfs',
    description:
      'Vollständig differentiierbares Shape-from-Shading-Framework in JAX. Optimiert Höhenfelder direkt mit einem differentiierbaren Hapke-Reflektanzmodell und bindet LOLA-DEMs als geometrischen Prior ein — verbessert die Mondtopographie-Rekonstruktion aus einzelnen LRO-NAC-Bildern.',
    tags: ['JAX', 'Differentiable Physics', 'Shape-from-Shading', 'Planetary Science'],
    url: 'https://github.com/afeldman/hapke-sfs',
  },
];
