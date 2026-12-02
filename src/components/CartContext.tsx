import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./ProductCard";

export type CartItem = Product & { quantity: number };

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product) => void;
  removeItem: (name: string) => void;
  changeQuantity: (name: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      addItem: (product) =>
        setItems((current) => {
          const existing = current.find((item) => item.name === product.name);
          if (existing) {
            return current.map((item) =>
              item.name === product.name
                ? { ...item, quantity: Math.min(10, item.quantity + 1) }
                : item,
            );
          }
          return [...current, { ...product, quantity: 1 }];
        }),
      removeItem: (name) =>
        setItems((current) => current.filter((item) => item.name !== name)),
      changeQuantity: (name, quantity) =>
        setItems((current) =>
          current.map((item) =>
            item.name === name
              ? { ...item, quantity: Math.min(10, Math.max(1, quantity)) }
              : item,
          ),
        ),
    }),
    [items, itemCount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
