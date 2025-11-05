export interface Loom {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  status: 'working' | 'idle' | 'maintenance';
  fabricType?: string;
  yarnLength?: number;
  estimatedCompletion?: string;
  designId?: string;
  designName?: string;
}

export interface Design {
  id: string;
  name: string;
  description?: string;
  frequency?: number; // Sıklık (tel/cm)
  width?: number; // En (cm)
  company?: string; // Firma
  createdDate: string;
}