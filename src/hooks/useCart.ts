import { useCartStore } from '../store/cartStore';

export function useCart() {
  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemsCount,
    getSubtotal,
    getTax,
    getTotal
  } = useCartStore();

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    itemsCount: getItemsCount(),
    subtotal: getSubtotal(),
    tax: getTax(),
    total: getTotal()
  };
}
