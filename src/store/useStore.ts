import { create } from 'zustand';
import { Product, CartItem, Order } from '../types';
import { mockProducts } from '../data/mock';

interface StoreState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  isCartOpen: boolean;
  
  // Actions
  toggleCart: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (customerInfo: Order['customerInfo']) => Order;
  
  // Admin actions
  updateProductStock: (productId: string, newStock: number) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  products: mockProducts,
  cart: [],
  orders: [],
  isCartOpen: false,

  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find(item => item.product.id === product.id);
    if (existingItem) {
      return {
        cart: state.cart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } 
            : item
        ),
        isCartOpen: true
      };
    }
    return { 
      cart: [...state.cart, { product, quantity: 1 }],
      isCartOpen: true
    };
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.product.id !== productId)
  })),

  updateQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    )
  })),

  clearCart: () => set({ cart: [] }),

  placeOrder: (customerInfo) => {
    const { cart } = get();
    const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    const orderTotal = cartTotal + customerInfo.shippingBase;
    
    const newOrder: Order = {
      id: Math.random().toString(36).substring(2, 9).toUpperCase(),
      date: new Date().toISOString(),
      items: [...cart],
      total: orderTotal,
      status: 'Pendente',
      customerInfo
    };

    set((state) => {
      // Manage stock deduction
      const updatedProducts = state.products.map(p => {
        const itemInCart = cart.find(c => c.product.id === p.id);
        if (itemInCart) {
          return { ...p, stock: p.stock - itemInCart.quantity };
        }
        return p;
      });

      return {
        orders: [newOrder, ...state.orders],
        products: updatedProducts,
        cart: [] // clear cart after order
      };
    });
    
    return newOrder;
  },

  updateProductStock: (productId, newStock) => set((state) => ({
    products: state.products.map(p => p.id === productId ? { ...p, stock: newStock } : p)
  })),

  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
  }))
}));
