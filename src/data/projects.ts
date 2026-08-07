export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: 'PTIFF',
    description: 'Placeholder — replace with a real description. Tooling for working with pyramidal TIFF imagery.',
    tags: ['Go', 'GDAL'],
    url: 'https://github.com/afeldman/ptiff',
  },
  {
    title: 'Hapke-SFS',
    description: 'Placeholder — replace with a real description. Shape-from-shading using the Hapke photometric model.',
    tags: ['Python', 'NumPy'],
    url: 'https://github.com/afeldman/hapke-sfs',
  },
  {
    title: 'Phobos',
    description: 'Placeholder — replace with a real description. Tools for planetary imagery of the Martian moon Phobos.',
    tags: ['Python', 'Scientific Computing'],
    url: 'https://github.com/afeldman/phobos',
  },
];
