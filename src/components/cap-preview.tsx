'use client';

import Image from 'next/image';
import type { CustomizationState } from '@/lib/types';
import { capModels } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { useMemo } from 'react';

interface CapPreviewProps {
  customization: CustomizationState;
}

export function CapPreview({ customization }: CapPreviewProps) {
  const { capModel, capView, customText, customLogo } = customization;

  const currentModel = useMemo(() => capModels.find((m) => m.id === capModel), [capModel]);
  const imageId = currentModel?.views[capView];
  const image = useMemo(() => imageId ? getPlaceholderImage(imageId) : undefined, [imageId]);

  return (
    <Card className="relative w-full p-4 sm:p-8 bg-card/50 overflow-hidden aspect-square max-w-2xl mx-auto shadow-inner">
      {image ? (
        <div className="relative w-full h-full transition-all duration-300 ease-in-out">
          <Image
            key={image.imageUrl}
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-contain"
            data-ai-hint={image.imageHint}
            priority
          />
          {/* Custom Text Overlay */}
          {customText.content && (
            <div
              className="absolute select-none pointer-events-none text-center"
              style={{
                left: `${customText.position.x}%`,
                top: `${customText.position.y}%`,
                transform: `translate(-50%, -50%)`,
                fontSize: `${customText.size}px`,
                fontWeight: customText.bold ? 'bold' : 'normal',
                fontStyle: customText.italic ? 'italic' : 'normal',
                fontFamily: `'${customText.font}', sans-serif`,
                color: 'white',
                textShadow: '0 0 5px rgba(0,0,0,0.7)',
                transition: 'all 0.2s ease-out',
                whiteSpace: 'pre-wrap',
                width: '80%'
              }}
            >
              {customText.content}
            </div>
          )}
          {/* Custom Logo Overlay */}
          {customLogo.src && (
            <div
              className="absolute select-none pointer-events-none"
              style={{
                left: `${customLogo.position.x}%`,
                top: `${customLogo.position.y}%`,
                width: `${customLogo.size}%`,
                transform: `translate(-50%, -50%) rotate(${customLogo.rotation}deg)`,
                transition: 'all 0.2s ease-out',
              }}
            >
                <Image
                  src={customLogo.src}
                  alt="Custom logo"
                  width={200}
                  height={200}
                  className="w-full h-auto object-contain"
                />
            </div>
          )}
        </div>
      ) : (
        <div className="text-muted-foreground flex items-center justify-center h-full">Select a cap model to begin</div>
      )}
    </Card>
  );
}
