import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ThemeId = "maroon" | "emerald" | "sapphire" | "ivory" | "onyx";

export const ROYAL_THEMES: Array<{
  id: ThemeId;
  name: string;
  description: string;
  className: string;
  swatches: string[];
}> = [
  {
    id: "maroon",
    name: "Chettinad Maroon",
    description: "Deep temple maroon with antique gold leaf.",
    className: "",
    swatches: ["oklch(0.16 0.028 25)", "oklch(0.5 0.16 22)", "oklch(0.78 0.13 85)"],
  },
  {
    id: "emerald",
    name: "Emerald Durbar",
    description: "Palace emerald with warm brass detailing.",
    className: "theme-emerald",
    swatches: ["oklch(0.16 0.035 165)", "oklch(0.45 0.11 162)", "oklch(0.8 0.13 90)"],
  },
  {
    id: "sapphire",
    name: "Sapphire Regalia",
    description: "Royal indigo blue with gilded highlights.",
    className: "theme-sapphire",
    swatches: ["oklch(0.16 0.05 265)", "oklch(0.45 0.15 265)", "oklch(0.82 0.12 88)"],
  },
  {
    id: "ivory",
    name: "Ivory Heritage",
    description: "Light ivory parchment with bronze and vermilion.",
    className: "theme-ivory",
    swatches: ["oklch(0.97 0.012 85)", "oklch(0.42 0.13 22)", "oklch(0.58 0.11 72)"],
  },
  {
    id: "onyx",
    name: "Onyx & Gold",
    description: "Black onyx luxury with pure gold accents.",
    className: "theme-onyx",
    swatches: ["oklch(0.13 0.008 60)", "oklch(0.55 0.1 70)", "oklch(0.83 0.14 88)"],
  },
];

export function themeClassName(id: ThemeId) {
  return ROYAL_THEMES.find((t) => t.id === id)?.className ?? "";
}

interface ThemeStore {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "maroon",
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "erode-masala-theme",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);