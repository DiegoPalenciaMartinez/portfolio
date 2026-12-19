import type { Localized } from '../i18n/ui';

export interface SceneModel {
  id: string;
  name: string;
  file: string;
  accent: string;
  origin: Localized;
}

/** Classic computer-graphics test models shown in the scene viewport. */
export const MODELS: SceneModel[] = [
  {
    id: 'dragon',
    name: 'Stanford Dragon',
    file: 'models/stanford-dragon.glb',
    accent: '#4ade80',
    origin: { es: 'Stanford 3D Scanning Repository, 1996', en: 'Stanford 3D Scanning Repository, 1996' },
  },
  {
    id: 'buddha',
    name: 'Happy Buddha',
    file: 'models/stanford-happy-buddha.glb',
    accent: '#ff8c00',
    origin: { es: 'Stanford 3D Scanning Repository, 1996', en: 'Stanford 3D Scanning Repository, 1996' },
  },
  {
    id: 'bunny',
    name: 'Stanford Bunny',
    file: 'models/stanford-bunny.glb',
    accent: '#00bfff',
    origin: { es: 'Stanford 3D Scanning Repository, 1994', en: 'Stanford 3D Scanning Repository, 1994' },
  },
  {
    id: 'teapot',
    name: 'Utah Teapot',
    file: 'models/utah-teapot.glb',
    accent: '#da70d6',
    origin: { es: 'Martin Newell, Universidad de Utah, 1975', en: 'Martin Newell, University of Utah, 1975' },
  },
];
