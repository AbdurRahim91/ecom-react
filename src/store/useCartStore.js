import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product, quantity = 1, variant = null) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => item.product.id === product.id && 
                      JSON.stringify(item.variant) === JSON.stringify(variant)
          );

          if (existingItemIndex >= 0) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += quantity;
            return { items: newItems };
          }

          return { items: [...state.items, { product, quantity, variant }] };
        });
      },

      removeItem: (productId, variant = null) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.product.id === productId && JSON.stringify(item.variant) === JSON.stringify(variant))
          )
        }));
      },

      updateQuantity: (productId, quantity, variant = null) => {
        if (quantity < 1) return;
        set((state) => ({
          items: state.items.map((item) => {
            if (item.product.id === productId && JSON.stringify(item.variant) === JSON.stringify(variant)) {
              return { ...item, quantity };
            }
            return item;
          })
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotals: () => {
        const { items } = get();
        const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        // Assuming flat tax rate and shipping for mock purposes
        const taxRate = 0.08;
        const tax = subtotal * taxRate;
        const shipping = subtotal > 100 ? 0 : 15; // Free shipping over $100
        const total = subtotal + tax + shipping;

        return { subtotal, tax, shipping, total };
      },
      
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      }
    }),
    {
      name: 'ecom-cart-storage',
      // Safe guard against corrupted localStorage
      tryCatch: true 
    }
  )
);
