export interface WritingPreview {
  title: string;
  description: string;
  url: string;
}

export const writingPreview: WritingPreview[] = [
  {
    title: 'PTIFF — Planetary TIFF',
    description:
      'An open, backward-compatible image standard for planetary science that encapsulates orbital-geometric metadata and physical auxiliary rasters directly in the TIFF/BigTIFF container.',
    url: '/publications',
  },
  {
    title: 'luna-data-mare',
    description:
      'An event-driven open-source platform for automatic ingestion, storage, and spatial query of planetary remote-sensing data across multiple bodies.',
    url: '/publications',
  },
  {
    title: 'Phobos',
    description:
      'A reproducible single-node Kubernetes bootstrap platform (k3s) on ARM hardware for developing cloud-native planetary-science software.',
    url: '/publications',
  },
  {
    title: 'Differentiable Hapke Shape-from-Shading',
    description:
      'A fully differentiable shape-from-shading framework in JAX for precise lunar topography reconstruction from single LRO-NAC images.',
    url: '/publications',
  },
];
