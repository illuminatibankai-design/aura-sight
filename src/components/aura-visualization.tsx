"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface AuraVisualizationProps {
  color: string;
  className?: string;
}

// Simple function to adjust HSL lightness
function adjustLightness(hsl: string, amount: number): string {
  const parts = hsl.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
  if (!parts) return hsl;
  const h = parseInt(parts[1], 10);
  const s = parseInt(parts[2], 10);
  let l = parseInt(parts[3], 10);
  l = Math.max(0, Math.min(100, l + amount));
  return `hsl(${h}, ${s}%, ${l}%)`;
}

// Simple function to convert hex to HSL
function hexToHsl(hex: string): string | null {
  if (!hex || typeof hex !== 'string') return null;

  let r = 0, g = 0, b = 0;
  // 3 digits
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  // 6 digits
  } else if (hex.length === 7) {
    r = parseInt(hex.substring(1, 3), 16);
    g = parseInt(hex.substring(3, 5), 16);
    b = parseInt(hex.substring(5, 7), 16);
  } else {
    return null; // Invalid hex
  }

  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  
  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `hsl(${h}, ${s}%, ${l}%)`;
}

export default function AuraVisualization({ color, className }: AuraVisualizationProps) {
  const [hslColor, setHslColor] = useState<string | null>(null);

  useEffect(() => {
    // Check if color is already hsl
    if (color.startsWith('hsl')) {
      setHslColor(color);
    } else {
      setHslColor(hexToHsl(color));
    }
  }, [color]);

  if (!hslColor) {
    return <div className={cn("w-full h-full bg-muted", className)} />;
  }
  
  const style = {
    "--aura-color-1": adjustLightness(hslColor, 20) + "33", // more transparent
    "--aura-color-2": adjustLightness(hslColor, 0) + "1A", // base color, more transparent
  } as React.CSSProperties;

  return (
    <div
      className={cn("w-full h-full opacity-50 aura-visualization", className)}
      style={style}
    />
  );
}
