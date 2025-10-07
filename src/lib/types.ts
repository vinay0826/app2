import type { capModels } from '@/lib/data';

export type CapModelId = (typeof capModels)[number]['id'];
export type CapView = 'front' | 'back' | 'left' | 'right';

export type CustomizationState = {
  capModel: CapModelId;
  capView: CapView;
  customText: {
    content: string;
    font: 'Inter' | 'Arial' | 'Courier New';
    size: number;
    bold: boolean;
    italic: boolean;
    position: { x: number; y: number };
  };
  customLogo: {
    src: string | null;
    size: number;
    rotation: number;
    position: { x: number; y: number };
  };
};

export type SetCustomizationState = React.Dispatch<React.SetStateAction<CustomizationState>>;
