/**
 * icons.ts — central Phosphor icon registry.
 * Phosphor Icons ONLY across the site (no mixed icon sets).
 *
 * Components import from the SSR-safe build so the registry can be used from
 * server components too; the `Icon` type is type-only (erased at build).
 */
import {
  Snowflake,
  Flame,
  ThermometerSimple,
  Wind,
  Buildings,
  Wrench,
  FlowArrow,
  Factory,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

export const iconMap: Record<string, Icon> = {
  Snowflake,
  Flame,
  ThermometerSimple,
  Wind,
  Buildings,
  Wrench,
  FlowArrow,
  Factory,
};

export function getIcon(name: string): Icon {
  return iconMap[name] ?? Wrench;
}
