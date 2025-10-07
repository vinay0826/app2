'use client';

import { useState } from 'react';
import { CapPreview } from '@/components/cap-preview';
import { CustomizationSidebar } from '@/components/customization-sidebar';
import { Header } from '@/components/header';
import type { CustomizationState, SetCustomizationState, Customizations } from '@/lib/types';
import { Toaster } from '@/components/ui/toaster';

const initialCustomizations: Customizations = {
  front: {
    customText: {
      content: 'CapStyle',
      font: 'Inter',
      size: 48,
      bold: true,
      italic: false,
      position: { x: 50, y: 30 },
      color: 'white',
    },
    customLogo: {
      src: null,
      size: 25,
      rotation: 0,
      position: { x: 50, y: 65 },
    },
  },
  back: {
    customText: { content: '', font: 'Inter', size: 24, bold: false, italic: false, position: { x: 50, y: 50 }, color: 'white' },
    customLogo: { src: null, size: 20, rotation: 0, position: { x: 50, y: 50 } },
  },
  left: {
    customText: { content: '', font: 'Inter', size: 24, bold: false, italic: false, position: { x: 50, y: 50 }, color: 'white' },
    customLogo: { src: null, size: 20, rotation: 0, position: { x: 50, y: 50 } },
  },
  right: {
    customText: { content: '', font: 'Inter', size: 24, bold: false, italic: false, position: { x: 50, y: 50 }, color: 'white' },
    customLogo: { src: null, size: 20, rotation: 0, position: { x: 50, y: 50 } },
  },
}


export default function Home() {
  const [customization, setCustomization] = useState<CustomizationState>({
    capModel: 'baseball-cap',
    capView: 'front',
    customizationsByView: initialCustomizations,
  });

  const currentViewCustoms = customization.customizationsByView[customization.capView];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-grow flex items-center justify-center">
            <CapPreview 
              capModel={customization.capModel}
              capView={customization.capView}
              customizations={currentViewCustoms}
              setCustomization={setCustomization}
            />
          </div>
          <div className="lg:w-[26rem] flex-shrink-0">
            <CustomizationSidebar
              customization={customization}
              setCustomization={setCustomization}
            />
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
