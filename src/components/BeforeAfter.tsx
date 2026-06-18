"use client";

import dynamic from "next/dynamic";
import { DuctworkPanel } from "./BeforeAfterPanels";

/**
 * BeforeAfter — the signature interactive moment. The slider is loaded
 * client-only (ssr:false) to avoid react-compare-slider's hydration mismatch;
 * during load/SSR we show the static "after" panel at the same dimensions, so
 * there's no layout shift. Photography is [PH] — swap the SVG panels for real
 * GBP photos before launch.
 */
const BeforeAfterSlider = dynamic(() => import("./BeforeAfterSlider"), {
  ssr: false,
  loading: () => (
    <div className="aspect-[16/10] w-full">
      <DuctworkPanel />
    </div>
  ),
});

export function BeforeAfter() {
  return (
    <div className="overflow-hidden rounded-card border border-steel shadow-card">
      <BeforeAfterSlider />
    </div>
  );
}
