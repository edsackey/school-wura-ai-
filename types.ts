
export interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  rollNumber: string;
  attendanceStatus: 'present' | 'absent' | 'late';
  photo: string;
  parentContact: string;
  transportId?: string;
}

export enum AppSection {
  DASHBOARD = 'DASHBOARD',
  STUDENTS = 'STUDENTS',
  FINANCE = 'FINANCE', // BigCapital Accounting Clone
  MOJALOOP_HUB = 'MOJALOOP_HUB', // Interoperable Payments
  POS_CASHIER = 'POS_CASHIER', // Merged POS, Invoices & Receipts
  STORE = 'STORE', // Inventory Management
  VISUAL_AI = 'VISUAL_AI', // Visual recognition for receipts/stock
  REPORTS = 'REPORTS',
  TRANSPORT = 'TRANSPORT',
  CANTEEN = 'CANTEEN',
  SCANNER = 'SCANNER',
  EXAMS = 'EXAMS'
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  descriptionLocal?: string; // For bilingual Twi/Hausa recording
  lang?: 'EN' | 'TWI' | 'HAUSA'; // Explicit language tag
  debit: number;
  credit: number;
  account: string;
  branch: string;
  status: 'Reconciled' | 'Pending' | 'Draft';
}

export type UserRole = 'ADMIN' | 'TEACHER' | 'PARENT';
