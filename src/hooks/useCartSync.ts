// Cart sync is now handled locally — no Shopify needed.
// This hook is kept for compatibility with __root.tsx
export function useCartSync() {
  // No-op: local cart is already persistent via Zustand persist middleware
}