import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, ItemCardapio } from '../types';

interface CartContextType {
  items: CartItem[];
  addItem: (item: ItemCardapio, quantidade?: number) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantidade: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: ItemCardapio, quantidade: number = 1) => {
    setItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.item.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantidade: cartItem.quantidade + quantidade }
            : cartItem
        );
      }
      return [...prev, { item, quantidade }];
    });
  };

  const removeItem = (itemId: number) => {
    setItems(prev => prev.filter(cartItem => cartItem.item.id !== itemId));
  };

  const updateQuantity = (itemId: number, quantidade: number) => {
    if (quantidade <= 0) {
      removeItem(itemId);
      return;
    }
    
    setItems(prev =>
      prev.map(cartItem =>
        cartItem.item.id === itemId
          ? { ...cartItem, quantidade }
          : cartItem
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, cartItem) => sum + (cartItem.item.preco * cartItem.quantidade), 0);
  const itemCount = items.reduce((sum, cartItem) => sum + cartItem.quantidade, 0);

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    total,
    itemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
