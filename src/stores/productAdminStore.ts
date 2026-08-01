import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface ProductAdminStore {
  hiddenIds: string[];
  hideProduct: (id: string) => void;
  showProduct: (id: string) => void;
  isHidden: (id: string) => boolean;
}

export const useProductAdminStore = create<ProductAdminStore>()(
  persist(
    (set, get) => ({
      hiddenIds: [],
      hideProduct: (id) => set({ hiddenIds: [...get().hiddenIds, id] }),
      showProduct: (id) => set({ hiddenIds: get().hiddenIds.filter((i) => i !== id) }),
      isHidden: (id) => get().hiddenIds.includes(id),
    }),
    {
      name: "erode-masala-product-admin-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
