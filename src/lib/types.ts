export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface DonationRecord {
  id: string;
  date: string;
  fullName: string;
  mobile: string;
  email: string;
  amount: number;
  source: string;
  paymentStatus: "Verified" | "Simulated" | "Flagged" | "Pending" | string;
  transactionId: string;
  orderId?: string;
}

export interface VolunteerRecord {
  id: string;
  date: string;
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  message: string;
}

export interface ContactRecord {
  id: string;
  date: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface RazorpayOrder {
  id: string;
  entity: string;
  amount: number;
  amount_paid: number;
  amount_due: number;
  currency: string;
  receipt: string;
  status: string;
  created_at: number;
}
