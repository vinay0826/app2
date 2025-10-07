'use client';

import Image from 'next/image';
import { capModels } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import type { CustomizationState } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CapPreviewProps {
  customization: CustomizationState;
}

export function CapPreview({ customization }: CapPreviewProps) {
  const { capModel, capView, customText, customLogo } = customization;

  const currentModel = useMemo(() => capModels.find((m) => m.id === capModel), [capModel]);
  const imageId = currentModel?.views[capView];
  const image = useMemo(() => imageId ? getPlaceholderImage(imageId) : undefined, [imageId]);
  const [activeElement, setActiveElement] = useState<'text' | 'logo' | 'none'>('none');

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
          <CustomElement
            id="text"
            type="text"
            customization={customization.customText}
            isActive={activeElement === 'text'}
            onClick={() => setActiveElement('text')}
          >
            {customText.content}
          </CustomElement>

          {customLogo.src && (
            <CustomElement
                id="logo"
                type="logo"
                customization={customization.customLogo}
                isActive={activeElement === 'logo'}
                onClick={() => setActiveElement('logo')}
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
function CustomElement({ id, type, customization, isActive, onClick, children }: {
    id: string;
    type: 'text' | 'logo';
    customization: any;
    isActive: boolean;
    onClick: () => void;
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
        const newX = ((e.clientX - parentRect.left) / parentRect.width) * 100;
        const newY = ((e.clientY - parentRect.top) / parentRect.height) * 100;
        
        const el = document.getElementById(id);
        if (el) {
          const newPosition = {x: Math.max(0, Math.min(100, newX)), y: Math.max(0, Math.min(100, newY))};
          if(type === 'text') {
            el.style.left = `${newPosition.x}%`;
            el.style.top = `${newPosition.y}%`;
          } else { // logo
            el.style.left = `${newPosition.x}%`;
            el.style.top = `${newPosition.y}%`;
          }
        }

    }, [isDragging, id, type]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
    }, []);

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
        whiteSpace: 'pre-wrap',
        width: '80%',
    } : {};

    const logoStyles = type === 'logo' ? {
        width: `${customization.size}%`,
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
                "mix-blend-multiply opacity-90 hover:opacity-100"
            )}
            style={{
                left: `${customization.position.x}%`,
                top: `${customization.position.y}%`,
                transform: `translate(-50%, -50%)`,
                transition: 'all 0.2s ease-out',
                ...textStyles,
                ...logoStyles,
            }}
            onMouseDown={handleMouseDown}
        >
            {children}
        </div>
    );
}
