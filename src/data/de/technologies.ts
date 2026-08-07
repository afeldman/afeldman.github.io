export interface TechCategory {
  category: string;
  items: string[];
}

export const technologies: TechCategory[] = [
  { category: 'Programmierung', items: ['Go', 'Python', 'Rust', 'C++'] },
  { category: 'Maschinelles Lernen', items: ['PyTorch', 'JAX', 'ONNX'] },
  { category: 'Cloud', items: ['AWS', 'Terraform', 'Kubernetes', 'FluxCD'] },
  { category: 'Wissenschaftlich', items: ['NumPy', 'GDAL', 'Jupyter'] },
];
