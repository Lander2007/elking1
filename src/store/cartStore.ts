import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, selectedColor: string, quantity?: number) => void;
  removeItem: (productId: string, selectedColor: string) => void;
  updateQuantity: (productId: string, selectedColor: string, quantity: number) => void;
  clearCart: () => void;
  getItemsCount: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product, selectedColor, quantity = 1) => {
        const items = get().items;
        const existingIndex = items.findIndex(
          (item) => item.product.id === product.id && item.selectedColor === selectedColor
        );

        if (existingIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingIndex].quantity += quantity;
          set({ items: updatedItems });
        } else {
          set({ items: [...items, { product, quantity, selectedColor }] });
        }
      },

      removeItem: (productId, selectedColor) => {
        set({
          items: get().items.filter(
            (item) => !(item.product.id === productId && item.selectedColor === selectedColor)
          )
        });
      },

      updateQuantity: (productId, selectedColor, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedColor);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId && item.selectedColor === selectedColor
              ? { ...item, quantity }
              : item
          )
        });
      },

      clearCart: () => set({ items: [] }),

      getItemsCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getTax: () => {
        // 15% estimated tax
        return get().getSubtotal() * 0.15;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        const shipping = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
        const tax = get().getTax();
        return subtotal + shipping + tax;
      }
    }),
    {
      name: 'king-store-cart',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
