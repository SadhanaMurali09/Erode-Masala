import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface StoreTag {
  id: string;
  /** Matches the Shopify product tag, lowercased */
  slug: string;
  /** Shown on the storefront filter bar */
  label: string;
  description: string;
  featured: boolean;
  order: number;
}

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface TagStore {
  tags: StoreTag[];
  createTag: (input: Omit<StoreTag, "id" | "order">) => void;
  updateTag: (id: string, patch: Partial<Omit<StoreTag, "id">>) => void;
  deleteTag: (id: string) => void;
  reorderTag: (id: string, direction: -1 | 1) => void;
  importTags: (slugs: string[]) => number;
  resetTags: () => void;
}

const titleCase = (slug: string) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

export const useTagStore = create<TagStore>()(
  persist(
    (set, get) => ({
      tags: [],

      createTag: (input) => {
        const slug = slugify(input.slug || input.label);
        if (!slug) return;
        if (get().tags.some((t) => t.slug === slug)) return;
        set({
          tags: [
            ...get().tags,
            {
              ...input,
              slug,
              id: `${slug}-${Date.now()}`,
              order: get().tags.length,
            },
          ],
        });
      },

      updateTag: (id, patch) =>
        set({
          tags: get().tags.map((t) =>
            t.id === id
              ? { ...t, ...patch, slug: patch.slug ? slugify(patch.slug) : t.slug }
              : t,
          ),
        }),

      deleteTag: (id) =>
        set({
          tags: get()
            .tags.filter((t) => t.id !== id)
            .map((t, i) => ({ ...t, order: i })),
        }),

      reorderTag: (id, direction) => {
        const tags = [...get().tags].sort((a, b) => a.order - b.order);
        const index = tags.findIndex((t) => t.id === id);
        const target = index + direction;
        if (index < 0 || target < 0 || target >= tags.length) return;
        [tags[index], tags[target]] = [tags[target], tags[index]];
        set({ tags: tags.map((t, i) => ({ ...t, order: i })) });
      },

      importTags: (slugs) => {
        const existing = new Set(get().tags.map((t) => t.slug));
        const fresh = slugs
          .map(slugify)
          .filter((s) => s && !existing.has(s))
          .filter((s, i, arr) => arr.indexOf(s) === i);
        if (fresh.length === 0) return 0;
        set({
          tags: [
            ...get().tags,
            ...fresh.map((slug, i) => ({
              id: `${slug}-${Date.now()}-${i}`,
              slug,
              label: titleCase(slug),
              description: "",
              featured: false,
              order: get().tags.length + i,
            })),
          ],
        });
        return fresh.length;
      },

      resetTags: () => set({ tags: [] }),
    }),
    {
      name: "erode-masala-tags",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);