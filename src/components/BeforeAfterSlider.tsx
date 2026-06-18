"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
} from "react-compare-slider";
import { FramingPanel, DuctworkPanel } from "./BeforeAfterPanels";

/**
 * The interactive slider. Loaded client-only (see BeforeAfter.tsx) because
 * react-compare-slider emits inline styles in a different order on the server
 * than the client, which trips React's hydration check.
 */
export default function BeforeAfterSlider() {
  return (
    <ReactCompareSlider
      className="aspect-[16/10] w-full"
      handle={
        <ReactCompareSliderHandle
          buttonStyle={{
            border: "2px solid #C8102E",
            background: "#fff",
            color: "#C8102E",
            boxShadow: "0 4px 14px rgba(10,26,48,0.25)",
          }}
          linesStyle={{ background: "#C8102E", width: 2 }}
        />
      }
      itemOne={<FramingPanel />}
      itemTwo={<DuctworkPanel />}
    />
  );
}
