
export enum ProductCategory {
  POWDER = "Powder",
  OILS = "Oils",
  CAPSULES = "Capsules",
  TABLETS = "Tablets",
  LEHYAMS = "Lehyams (Herbal Jams)",
  ARISHTAMS_ASAVAS = "Arishtams/Asavas (Fermented Decoctions)",
  GRITHAMS = "Grithams (Medicated Ghee)",
  CHOORNAMS = "Choornams (Powders)",
  KASHAYAMS = "Kashayams (Decoctions)",
  OTHER = "Other"
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description?: string;
  lowStockThreshold: number; // For overall product
}

export interface StockItem {
  id: string; // Unique ID for this stock item/batch
  productId: string; // Links to Product
  productName: string; // For easier display
  batchNumber: string;
  quantity: number; // Current quantity of this batch
  initialQuantity: number; // Initial quantity when stocked in
  expiryDate: string; // ISO Date string
  supplierName?: string;
  dateAdded: string; // ISO Date string of stock in
}

export interface StockTransaction {
  id: string;
  stockItemId: string; // Which specific batch was affected
  productId: string;
  type: 'in' | 'out';
  quantityChanged: number;
  transactionDate: string; // ISO Date string
  reason?: string; // For stock out
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string; // Username
  role: 'admin' | 'staff';
  profilePictureUrl?: string; // base64 string
}

// For charts
export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface StockTrendDataPoint {
  date: string;
  stockedIn: number;
  stockedOut: number;
}
