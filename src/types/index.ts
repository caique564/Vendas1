export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Processando' | 'Enviado' | 'Entregue';
  customerInfo: {
    name: string;
    email: string;
    shippingBase: number;
  };
}
