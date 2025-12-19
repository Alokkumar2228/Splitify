export type SplitType = 'equal' | 'exact' | 'percentage';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  members: User[];
  createdAt: Date;
  emoji?: string;
}

export interface ExpenseSplit {
  userId: string;
  amount: number;
  percentage?: number;
}

export interface Expense {
  id: string;
  groupId: string;
  description: string;
  amount: number;
  paidBy: string; // userId
  splitType: SplitType;
  splits: ExpenseSplit[];
  createdAt: Date;
  category?: string;
}

export interface Settlement {
  id: string;
  groupId: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  createdAt: Date;
}

export interface Balance {
  userId: string;
  owes: { [toUserId: string]: number };
  isOwed: { [fromUserId: string]: number };
  netBalance: number;
}

export interface SimplifiedDebt {
  from: string;
  to: string;
  amount: number;
}
