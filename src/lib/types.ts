export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export type ReturnReason = 'Damaged' | 'Wrong Item' | 'Too Small' | 'Too Large' | 'Changed Mind' | 'Defective';
export type RequestedAction = 'Refund' | 'Exchange' | 'Store Credit';
export type ReturnStatus = 'pending' | 'reviewed' | 'approved' | 'rejected' | 'processed' | 'escalated' | 'cancelled';
export type ReturnPriority = 'low' | 'medium' | 'high' | 'critical';
export type StoreStatus = 'Active' | 'Trial' | 'Suspended';
export type ActivityType = 'create' | 'update' | 'approve' | 'reject' | 'note';

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  customerId: string;
  orderNumber: string;
  orderDate: string;
  totalAmount: number;
  products: { productId: string; quantity: number; price: number }[];
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
}

export interface Store {
  id: string;
  ownerId: string;
  name: string;
  shopifyDomain: string;
  status: StoreStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface ReturnRequest {
  id: string;
  storeId: string;
  customerId: string;
  orderId: string;
  shopifyReturnId: string | null;
  customerName: string;
  customerEmail: string;
  orderNumber: string;
  productNames: string[]; // e.g., ['Men\'s T-Shirt', 'Cargo Shorts']
  returnReason: ReturnReason;
  requestedAction: RequestedAction;
  status: ReturnStatus;
  priority: ReturnPriority;
  returnDate: string; // ISO string
  returnDeadline: string; // ISO string for review/action deadline
  notes?: string;
  resolution?: string;
  amountRefunded?: number;
  exchangeOrderId?: string;
  createdAt: string;
  updatedAt: string;
  lineItems: { productId: string; quantity: number; reason: ReturnReason; status: ReturnStatus; price: number }[];
  attachments?: string[]; // URLs to images/files
  shippingLabelUrl?: string;
  trackingNumber?: string;
}

export interface RecentActivityItem {
  id: string;
  returnRequestId: string;
  returnRequestOrderNumber: string;
  userId: string;
  userName: string;
  type: ActivityType;
  description: string;
  timestamp: string;
}

export interface DashboardStats {
  totalReturns: number;
  pendingReturns: number;
  approvedReturns: number;
  rejectedReturns: number;
  highPriority: number;
  averageProcessingTime: string; // e.g., "2.5 days"
  totalRefundAmount: number;
}