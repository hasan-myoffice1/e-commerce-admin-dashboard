
export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'Shipped' | 'Processing' | 'Pending' | 'Cancelled';
  paymentMethod: string;
}

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  category: string;
  price: number;
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  totalSpent: number;
  lastOrder: string;
}

export type Page = 'Dashboard' | 'Orders' | 'Products' | 'Customers' | 'Analytics' | 'Settings';
