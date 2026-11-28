import type { ComponentType } from 'react';
export interface Demo { title: string; code: string; Preview: ComponentType; }
export interface CatalogPage { id: string; name: string; category: string; description: string; componentPath: string; note?: string; demos: Demo[]; }
