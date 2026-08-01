import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "./cartStore";

export type PaymentMethod = "cod" | "upi" | "whatsapp";
export type OrderStatus = "new" | "confirmed" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  city: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  notes?: string;
}

interface OrderStore {
  orders: Order[];
  placeOrder: (order: Omit<Order, "id" | "createdAt" | "status">) => string;
  updateStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],

      placeOrder: (orderData) => {
        const id = `EM-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const newOrder: Order = {
          ...orderData,
          id,
          createdAt: new Date().toISOString(),
          status: "new",
        };
        set({ orders: [newOrder, ...get().orders] });
        return id;
      },

      updateStatus: (orderId, status) => {
        set({
          orders: get().orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        });
      },

      deleteOrder: (orderId) => {
        set({ orders: get().orders.filter((o) => o.id !== orderId) });
      },
    }),
    {
      name: "erode-masala-orders-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
