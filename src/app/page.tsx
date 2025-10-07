'use client';

import { useState } from 'react';
import { CapPreview } from '@/components/cap-preview';
import { CustomizationSidebar } from '@/components/customization-sidebar';
import { Header } from '@/components/header';
import type { CustomizationState } from '@/lib/types';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [customization, setCustomization] = useState<CustomizationState>({
    capModel: 'baseball-cap',
    capView: 'front',
    customText: {
      content: 'CapStyle',
      font: 'Inter',
      size: 48,
      bold: true,
      italic: false,
      position: { x: 50, y: 30 },
    },
    customLogo: {
      src: null,
      size: 25,
      rotation: 0,
      position: { x: 50, y: 65 },
    },
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-grow flex items-center justify-center">
            <CapPreview customization={customization} />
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
