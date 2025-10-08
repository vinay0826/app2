'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import { capModels } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import type { CustomizationState, SetCustomizationState } from "@/lib/types";
import { Bold, Italic, RotateCcw } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface CustomizationSidebarProps {
  customization: CustomizationState;
  setCustomization: SetCustomizationState;
}

const availableLogos = [
  '/logos/logo1.svg',
  '/logos/logo2.svg',
];


export function CustomizationSidebar({
  customization,
  setCustomization,
}: CustomizationSidebarProps) {
    const { toast } = useToast();
    const currentView = customization.capView;
    const currentCustoms = customization.customizationsByView[currentView];

    const handleLogoSelect = (logoSrc: string) => {
      setCustomization((prev) => ({
        ...prev,
        customizationsByView: {
          ...prev.customizationsByView,
          [currentView]: {
            ...prev.customizationsByView[currentView],
            customLogo: {
              ...prev.customizationsByView[currentView].customLogo,
              src: logoSrc,
            },
          },
        },
      }));
    };

    const handleResetLogo = () => {
      setCustomization((prev) => ({
        ...prev,
        customizationsByView: {
          ...prev.customizationsByView,
          [currentView]: {
            ...prev.customizationsByView[currentView],
            customLogo: {
              ...prev.customizationsByView[currentView].customLogo,
              src: null,
              size: 25,
              rotation: 0,
              position: { x: 50, y: 65 },
            },
          },
        },
      }));
    }

  return (
    <aside className="w-full p-4 md:p-6 bg-card rounded-lg shadow-lg h-full">
        <h2 className="text-2xl font-bold mb-4">Customize Your Cap</h2>
      <Accordion type="multiple" defaultValue={["model", "view", "text", "logo"]} className="w-full">
        {/* Model Selection */}
        <AccordionItem value="model">
          <AccordionTrigger>Cap Model</AccordionTrigger>
          <AccordionContent>
            <ToggleGroup
              type="single"
              value={customization.capModel}
              onValueChange={(value) => {
                if(value) setCustomization((prev) => ({ ...prev, capModel: value as any }))
              }}
              className="grid grid-cols-3 gap-2"
            >
              {capModels.map((model) => {
                const thumbnail = getPlaceholderImage(model.thumbnail);
                return (
                  <ToggleGroupItem key={model.id} value={model.id} aria-label={model.name} className="h-auto p-0 rounded-md border border-transparent data-[state=on]:border-accent data-[state=on]:ring-2 data-[state=on]:ring-accent/50">
                    <div className="flex flex-col items-center p-2 gap-2 aspect-square justify-center">
                        {thumbnail && <Image src={thumbnail.imageUrl} alt={model.name} width={80} height={80} className="rounded-md object-cover" data-ai-hint={thumbnail.imageHint} />}
                        <span className="text-xs text-center">{model.name}</span>
                    </div>
                  </ToggleGroupItem>
                );
              })}
            </ToggleGroup>
          </AccordionContent>
        </AccordionItem>

        {/* View Selection */}
        <AccordionItem value="view">
            <AccordionTrigger>Cap View</AccordionTrigger>
            <AccordionContent>
                <Tabs value={customization.capView} onValueChange={(value) => setCustomization(prev => ({ ...prev, capView: value as any }))}>
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="front">Front</TabsTrigger>
                        <TabsTrigger value="back">Back</TabsTrigger>
                        <TabsTrigger value="left">Left</TabsTrigger>
                        <TabsTrigger value="right">Right</TabsTrigger>
                    </TabsList>
                </Tabs>
            </AccordionContent>
        </AccordionItem>

        {/* Text Customization */}
        <AccordionItem value="text">
          <AccordionTrigger>Add Text</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-4">
            <Input
              placeholder="Your Text Here"
              value={currentCustoms.customText.content}
              onChange={(e) =>
                setCustomization((prev) => ({
                  ...prev,
                  customizationsByView: {
                    ...prev.customizationsByView,
                    [currentView]: { ...prev.customizationsByView[currentView], customText: { ...prev.customizationsByView[currentView].customText, content: e.target.value } },
                  },
                }))
              }
            />
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Font</Label>
                    <Select
                        value={currentCustoms.customText.font}
                        onValueChange={(value) =>
                          setCustomization((prev) => ({
                            ...prev,
                            customizationsByView: {
                              ...prev.customizationsByView,
                              [currentView]: { ...prev.customizationsByView[currentView], customText: { ...prev.customizationsByView[currentView].customText, font: value as any } },
                            },
                          }))
                        }
                    >
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                        <SelectItem value="Inter">Inter</SelectItem>
                        <SelectItem value="Arial">Arial</SelectItem>
                        <SelectItem value="Courier New">Courier New</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label>Style</Label>
                    <ToggleGroup type="multiple" value={(currentCustoms.customText.bold ? ['bold'] : []).concat(currentCustoms.customText.italic ? ['italic'] : [])} onValueChange={(value) => {
                        setCustomization(prev => ({
                            ...prev,
                            customizationsByView: {
                              ...prev.customizationsByView,
                              [currentView]: { ...prev.customizationsByView[currentView], customText: {
                                ...prev.customizationsByView[currentView].customText,
                                bold: value.includes('bold'),
                                italic: value.includes('italic')
                              } },
                            },
                        }))
                    }} className="w-full">
                        <ToggleGroupItem value="bold" aria-label="Bold" className="w-1/2"><Bold className="h-4 w-4" /></ToggleGroupItem>
                        <ToggleGroupItem value="italic" aria-label="Italic" className="w-1/2"><Italic className="h-4 w-4" /></ToggleGroupItem>
                    </ToggleGroup>
                </div>
            </div>
            <div>
              <Label>Font Size: {currentCustoms.customText.size}px</Label>
              <Slider
                min={12}
                max={72}
                step={1}
                value={[currentCustoms.customText.size]}
                onValueChange={(value) =>
                  setCustomization((prev) => ({
                    ...prev,
                    customizationsByView: {
                      ...prev.customizationsByView,
                      [currentView]: { ...prev.customizationsByView[currentView], customText: { ...prev.customizationsByView[currentView].customText, size: value[0] } },
                    },
                  }))
                }
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Logo Customization */}
        <AccordionItem value="logo">
          <AccordionTrigger>Add Logo</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-4">
             <div className="space-y-2">
                <Label>Choose a logo</Label>
                <div className="flex flex-wrap gap-2">
                  {availableLogos.map((logoSrc) => (
                    <Button 
                      key={logoSrc}
                      variant={currentCustoms.customLogo.src === logoSrc ? 'secondary' : 'outline'}
                      size="icon"
                      className="h-16 w-16"
                      onClick={() => handleLogoSelect(logoSrc)}
                    >
                      <Image src={logoSrc} alt={`logo preview`} width={40} height={40} className="p-1" />
                    </Button>
                  ))}
                </div>
             </div>
             <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={handleResetLogo} disabled={!currentCustoms.customLogo.src}>
                    <RotateCcw className="h-4 w-4"/>
                    <span className="sr-only">Reset Logo</span>
                </Button>
             </div>
            {currentCustoms.customLogo.src && (
                <>
                    <div>
                        <Label>Size: {currentCustoms.customLogo.size}%</Label>
                        <Slider min={5} max={80} step={1} value={[currentCustoms.customLogo.size]} onValueChange={v => setCustomization(p => ({ ...p, customizationsByView: { ...p.customizationsByView, [currentView]: { ...p.customizationsByView[currentView], customLogo: { ...p.customizationsByView[currentView].customLogo, size: v[0] } } } }))} />
                    </div>
                    <div>
                        <Label>Rotation: {currentCustoms.customLogo.rotation}°</Label>
                        <Slider min={-180} max={180} step={1} value={[currentCustoms.customLogo.rotation]} onValueChange={v => setCustomization(p => ({ ...p, customizationsByView: { ...p.customizationsByView, [currentView]: { ...p.customizationsByView[currentView], customLogo: { ...p.customizationsByView[currentView].customLogo, rotation: v[0] } } } }))} />
                    </div>
                </>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}
