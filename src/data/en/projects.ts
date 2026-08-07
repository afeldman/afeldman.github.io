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
      'An open, backward-compatible image standard for planetary science. Encapsulates orbital-geometric metadata (SPICE, camera models) and physical auxiliary rasters directly in the TIFF/BigTIFF container — with the C++23 reference library libptiff.',
    tags: ['C++23', 'TIFF/BigTIFF', 'Planetary Data Standard'],
    url: 'https://github.com/afeldman/ptiff',
  },
  {
    title: 'luna-data-mare',
    description:
      'An event-driven open-source microservice platform automating the ingestion, storage, and spatial query of planetary remote-sensing data. Plugin-based for the Moon, Mars, and Mercury (Go + Python), coordinated over Redpanda, with the luna-data-telescope browser client.',
    tags: ['Go', 'Python', 'Microservices', 'Kubernetes'],
    url: 'https://github.com/afeldman/luna-data-mare',
  },
  {
    title: 'Phobos',
    description:
      'A reproducible bootstrap platform for single-node Kubernetes (k3s) on ARM hardware. Provisions seven infrastructure services via a Helm chart chain — the local development base for luna-data-mare and a precursor to the Solar GitOps platform.',
    tags: ['Kubernetes', 'k3s', 'Helm', 'Raspberry Pi'],
    url: 'https://github.com/afeldman/phobos',
  },
  {
    title: 'sfs',
    description:
      'A fully differentiable shape-from-shading framework in JAX. Optimizes height fields directly with a differentiable Hapke reflectance model and incorporates LOLA DEMs as a geometric prior — improving lunar topography reconstruction from single LRO-NAC images.',
    tags: ['JAX', 'Differentiable Physics', 'Shape-from-Shading', 'Planetary Science'],
    url: 'https://github.com/afeldman/hapke-sfs',
  },
];
