export interface Expense {
  id: number;
  title: string;
  cat: string;
  amount: number;
  date: string;
  desc?: string;
}

export interface SavingsCard {
  id: number;
  name: string;
  target?: number;
  color?: string;
}

export interface SavingsEntry {
  id: number;
  cardId: number;
  amount: number;
  date: string;
  note?: string;
}

export interface Reminder {
  id: number;
  cat: string;
  date: string;
  note: string;
}

export interface AppState {
  expenses: Expense[];
  cats: string[];
  catColors: Record<string, string>;
  budget: number;
  targets: Record<string, number>;
  rems: Reminder[];
  savingsCards: SavingsCard[];
  savingsEntries: SavingsEntry[];
  name: string;
  brandText: string;
  theme: string;
  showAmounts: boolean;
  showDashboard: boolean;
}
