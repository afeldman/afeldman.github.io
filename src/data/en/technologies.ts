export interface TechCategory {
  category: string;
  items: string[];
}

export const technologies: TechCategory[] = [
  { category: 'Programming', items: ['Go', 'Python', 'Rust', 'C++'] },
  { category: 'Machine Learning', items: ['PyTorch', 'JAX', 'ONNX'] },
  { category: 'Cloud', items: ['AWS', 'Terraform', 'Kubernetes', 'FluxCD'] },
  { category: 'Scientific', items: ['NumPy', 'GDAL', 'Jupyter'] },
];
