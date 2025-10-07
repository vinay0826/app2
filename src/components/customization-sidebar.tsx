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
import { Bold, Italic, RotateCcw, Upload } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface CustomizationSidebarProps {
  customization: CustomizationState;
  setCustomization: SetCustomizationState;
}

export function CustomizationSidebar({
  customization,
  setCustomization,
}: CustomizationSidebarProps) {
    const { toast } = useToast();

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
              toast({
                title: "File too large",
                description: "Please upload a logo smaller than 2MB.",
                variant: "destructive",
              });
              return;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setCustomization((prev) => ({
                        ...prev,
                        customLogo: {
                            ...prev.customLogo,
                            src: event.target!.result as string,
                        },
                    }));
                }
            };
            reader.onerror = () => {
              toast({
                title: "Upload Error",
                description: "Could not read the selected file.",
                variant: "destructive",
              });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleResetLogo = () => {
      setCustomization((prev) => ({
        ...prev,
        customLogo: {
          src: null,
          size: 25,
          rotation: 0,
          position: { x: 50, y: 65 },
        },
      }))
      const fileInput = document.getElementById('logo-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    }

  return (
    <aside className="w-full p-4 md:p-6 bg-card rounded-lg shadow-lg h-full">
        <h2 className="text-2xl font-bold mb-4">Customize Your Cap</h2>
      <Accordion type="multiple" defaultValue={["model", "view", "text"]} className="w-full">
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
              value={customization.customText.content}
              onChange={(e) =>
                setCustomization((prev) => ({
                  ...prev,
                  customText: { ...prev.customText, content: e.target.value },
                }))
              }
            />
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Font</Label>
                    <Select
                        value={customization.customText.font}
                        onValueChange={(value) =>
                        setCustomization((prev) => ({
                            ...prev,
                            customText: { ...prev.customText, font: value as any },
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
                    <ToggleGroup type="multiple" value={(customization.customText.bold ? ['bold'] : []).concat(customization.customText.italic ? ['italic'] : [])} onValueChange={(value) => {
                        setCustomization(prev => ({
                            ...prev,
                            customText: {
                                ...prev.customText,
                                bold: value.includes('bold'),
                                italic: value.includes('italic')
                            }
                        }))
                    }} className="w-full">
                        <ToggleGroupItem value="bold" aria-label="Bold" className="w-1/2"><Bold className="h-4 w-4" /></ToggleGroupItem>
                        <ToggleGroupItem value="italic" aria-label="Italic" className="w-1/2"><Italic className="h-4 w-4" /></ToggleGroupItem>
                    </ToggleGroup>
                </div>
            </div>
            <div>
              <Label>Font Size: {customization.customText.size}px</Label>
              <Slider
                min={12}
                max={72}
                step={1}
                value={[customization.customText.size]}
                onValueChange={(value) =>
                  setCustomization((prev) => ({
                    ...prev,
                    customText: { ...prev.customText, size: value[0] },
                  }))
                }
              />
            </div>
            <div>
                <Label>Position</Label>
                <div className="space-y-2 pt-2">
                     <div className="flex items-center gap-2">
                        <span className="w-4 text-sm text-muted-foreground">X</span>
                        <Slider min={0} max={100} step={1} value={[customization.customText.position.x]} onValueChange={v => setCustomization(p => ({...p, customText: {...p.customText, position: {...p.customText.position, x: v[0]}}}))} />
                     </div>
                     <div className="flex items-center gap-2">
                        <span className="w-4 text-sm text-muted-foreground">Y</span>
                        <Slider min={0} max={100} step={1} value={[customization.customText.position.y]} onValueChange={v => setCustomization(p => ({...p, customText: {...p.customText, position: {...p.customText.position, y: v[0]}}}))} />
                     </div>
                </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Logo Customization */}
        <AccordionItem value="logo">
          <AccordionTrigger>Add Logo</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-4">
             <div className="flex gap-2">
                <Button asChild variant="outline" className="flex-1">
                    <label htmlFor="logo-upload" className="cursor-pointer flex items-center justify-center gap-2">
                        <Upload className="h-4 w-4" />
                        <span>Upload Logo</span>
                    </label>
                </Button>
                <Input id="logo-upload" type="file" accept="image/png, image/jpeg, image/svg+xml" className="hidden" onChange={handleLogoUpload}/>
                <Button variant="ghost" size="icon" onClick={handleResetLogo} disabled={!customization.customLogo.src}>
                    <RotateCcw className="h-4 w-4"/>
                    <span className="sr-only">Reset Logo</span>
                </Button>
             </div>
            {customization.customLogo.src && (
                <>
                    <div>
                        <Label>Size: {customization.customLogo.size}%</Label>
                        <Slider min={5} max={80} step={1} value={[customization.customLogo.size]} onValueChange={v => setCustomization(p => ({...p, customLogo: {...p.customLogo, size: v[0]}}))} />
                    </div>
                    <div>
                        <Label>Rotation: {customization.customLogo.rotation}°</Label>
                        <Slider min={-180} max={180} step={1} value={[customization.customLogo.rotation]} onValueChange={v => setCustomization(p => ({...p, customLogo: {...p.customLogo, rotation: v[0]}}))} />
                    </div>
                     <div>
                        <Label>Position</Label>
                        <div className="space-y-2 pt-2">
                            <div className="flex items-center gap-2">
                                <span className="w-4 text-sm text-muted-foreground">X</span>
                                <Slider min={0} max={100} step={1} value={[customization.customLogo.position.x]} onValueChange={v => setCustomization(p => ({...p, customLogo: {...p.customLogo, position: {...p.customLogo.position, x: v[0]}}}))} />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-4 text-sm text-muted-foreground">Y</span>
                                <Slider min={0} max={100} step={1} value={[customization.customLogo.position.y]} onValueChange={v => setCustomization(p => ({...p, customLogo: {...p.customLogo, position: {...p.customLogo.position, y: v[0]}}}))} />
                            </div>
                        </div>
                    </div>
                </>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}
