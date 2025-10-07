import type { capModels } from '@/lib/data';

export type CapModelId = (typeof capModels)[number]['id'];
export type CapView = 'front' | 'back' | 'left' | 'right';

export type CustomText = {
  content: string;
  font: 'Inter' | 'Arial' | 'Courier New';
  size: number;
  bold: boolean;
  italic: boolean;
  position: { x: number; y: number };
  color: string;
};

export type CustomLogo = {
  src: string | null;
  size: number;
  rotation: number;
  position: { x: number; y: number };
};

export type CustomizationsForView = {
  customText: CustomText;
  customLogo: CustomLogo;
};

export type Customizations = Record<CapView, CustomizationsForView>;

export type CustomizationState = {
  capModel: CapModelId;
  capView: CapView;
  customizationsByView: Customizations;
};

export type SetCustomizationState = React.Dispatch<React.SetStateAction<CustomizationState>>;
