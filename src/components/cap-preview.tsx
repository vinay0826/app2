'use client';

import Image from 'next/image';
import { capModels } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import type { CustomizationState, SetCustomizationState, CapView, CustomizationsForView, CapModelId } from '@/lib/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';


interface CapPreviewProps {
  capModel: CapModelId;
  capView: CapView;
  customizations: CustomizationsForView;
  setCustomization: SetCustomizationState;
}

export function CapPreview({ capModel, capView, customizations, setCustomization }: CapPreviewProps) {
  const currentModel = useMemo(() => capModels.find((m) => m.id === capModel), [capModel]);
  const imageId = currentModel?.views[capView];
  const image = useMemo(() => imageId ? getPlaceholderImage(imageId) : undefined, [imageId]);
  const [activeElement, setActiveElement] = useState<'text' | 'logo' | 'none'>('none');
  const { customText, customLogo } = customizations;

  const handleUpdatePosition = (type: 'text' | 'logo', newPosition: { x: number, y: number }) => {
    setCustomization(prev => {
        const newCustomizations = { ...prev.customizationsByView };
        if (type === 'text') {
            newCustomizations[capView].customText.position = newPosition;
        } else {
            newCustomizations[capView].customLogo.position = newPosition;
        }
        return { ...prev, customizationsByView: newCustomizations };
    });
};

  return (
    <Card 
        className="relative w-full p-4 sm:p-8 bg-card/50 overflow-hidden aspect-square max-w-2xl mx-auto shadow-inner"
        onClick={(e) => {
            if (e.target === e.currentTarget) {
                setActiveElement('none');
            }
        }}
    >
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
            draggable={false}
          />

          {customText.content && (
            <CustomElement
              id={`text-${capView}`}
              type="text"
              customization={customText}
              isActive={activeElement === 'text'}
              onClick={() => setActiveElement('text')}
              onUpdatePosition={(pos) => handleUpdatePosition('text', pos)}
            >
              {customText.content}
            </CustomElement>
          )}

          {customLogo.src && (
            <CustomElement
                id={`logo-${capView}`}
                type="logo"
                customization={customLogo}
                isActive={activeElement === 'logo'}
                onClick={() => setActiveElement('logo')}
                onUpdatePosition={(pos) => handleUpdatePosition('logo', pos)}
            >
                <Image
                  src={customLogo.src}
                  alt="Custom logo"
                  fill
                  className="w-full h-auto object-contain pointer-events-none"
                  draggable={false}
                />
            </CustomElement>
          )}
        </div>
      ) : (
        <div className="text-muted-foreground flex items-center justify-center h-full">Select a cap model to begin</div>
      )}
    </Card>
  );
}

// A generic component for draggable and resizable elements
function CustomElement({ id, type, customization, isActive, onClick, onUpdatePosition, children }: {
    id: string;
    type: 'text' | 'logo';
    customization: any;
    isActive: boolean;
    onClick: () => void;
    onUpdatePosition: (position: { x: number, y: number }) => void;
    children: React.ReactNode;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    
    // Using a ref for customization to avoid re-running useEffect
    const customizationRef = useRef(customization);
    useEffect(() => {
        customizationRef.current = customization;
    }, [customization]);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onClick();
        setIsDragging(true);
    };

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging || !containerRef.current) return;
        const parent = containerRef.current.parentElement;
        if (!parent) return;

        const parentRect = parent.getBoundingClientRect();
        
        const elementRect = containerRef.current.getBoundingClientRect();
        
        // Calculate new position based on cursor, constrained to parent boundaries
        let newX = ((e.clientX - parentRect.left) / parentRect.width) * 100;
        let newY = ((e.clientY - parentRect.top) / parentRect.height) * 100;

        // Constrain the element to stay within the parent bounds
        const halfWidth = (elementRect.width / parentRect.width) * 50;
        const halfHeight = (elementRect.height / parentRect.height) * 50;

        newX = Math.max(halfWidth, Math.min(100 - halfWidth, newX));
        newY = Math.max(halfHeight, Math.min(100 - halfHeight, newY));

        const newPosition = { x: newX, y: newY };
        
        containerRef.current.style.left = `${newPosition.x}%`;
        containerRef.current.style.top = `${newPosition.y}%`;

    }, [isDragging]);

    const handleMouseUp = useCallback(() => {
        if (!isDragging || !containerRef.current) return;
        setIsDragging(false);
        const parent = containerRef.current.parentElement;
        if (!parent) return;

        const parentRect = parent.getBoundingClientRect();
        const elementRect = containerRef.current.getBoundingClientRect();

        const newX = ((elementRect.left + elementRect.width / 2 - parentRect.left) / parentRect.width) * 100;
        const newY = ((elementRect.top + elementRect.height / 2 - parentRect.top) / parentRect.height) * 100;

        onUpdatePosition({ x: newX, y: newY });

        toast({
            title: "Position Updated",
            description: `${type === 'text' ? 'Text' : 'Logo'} position saved.`,
            duration: 2000,
        });

    }, [isDragging, onUpdatePosition, type]);

    useEffect(() => {
        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        } else {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, handleMouseMove, handleMouseUp]);


    const textStyles = type === 'text' ? {
        fontSize: `${customization.size}px`,
        fontWeight: customization.bold ? 'bold' : 'normal',
        fontStyle: customization.italic ? 'italic' : 'normal',
        fontFamily: `'${customization.font}', sans-serif`,
        color: 'white',
        textShadow: '0 0 5px rgba(0,0,0,0.7)',
        whiteSpace: 'pre',
    } : {};

    const logoStyles = type === 'logo' ? {
        width: `${customization.size}%`,
        aspectRatio: '1 / 1', // Keep logo proportional
        transform: `translate(-50%, -50%) rotate(${customization.rotation}deg)`,
    } : {};

    return (
        <div
            id={id}
            ref={containerRef}
            className={cn(
                "absolute select-none",
                type === 'text' ? "text-center" : "",
                isActive && "ring-2 ring-accent ring-dashed",
                isDragging ? "cursor-grabbing" : "cursor-grab",
                "mix-blend-multiply opacity-90 hover:opacity-100 p-2"
            )}
            style={{
                left: `${customization.position.x}%`,
                top: `${customization.position.y}%`,
                transform: `translate(-50%, -50%)`,
                ...textStyles,
                ...logoStyles,
            }}
            onMouseDown={handleMouseDown}
        >
            {children}
        </div>
    );
}
