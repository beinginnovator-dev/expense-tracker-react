import { useState, useEffect, useCallback } from 'react';
import { AppState, Expense, SavingsEntry, Reminder, SavingsCard } from '../types';

const STORAGE_KEY = 'expense-tracker-react-ts-v1';

const defaultState: AppState = {
  expenses: [],
  cats: ['Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Other'],
  catColors: {
    Food: 'linear-gradient(135deg,#FF8A65,#FF7043)',
    Travel: 'linear-gradient(135deg,#4FC3F7,#29B6F6)',
    Bills: 'linear-gradient(135deg,#BA68C8,#AB47BC)',
    Shopping: 'linear-gradient(135deg,#F06292,#EC407A)',
    Health: 'linear-gradient(135deg,#81C784,#66BB6A)',
    Other: 'linear-gradient(135deg,#90A4AE,#78909C)',
  },
  budget: 0,
  targets: {},
  rems: [],
  savingsCards: [],
  savingsEntries: [],
  name: 'User Name',
  brandText: 'C&K',
  theme: 'matt',
  showAmounts: false,
  showDashboard: true,
};

export function useExpenseStore() {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addExpense = useCallback((exp: Omit<Expense, 'id'>) => {
    setState(s => ({
      ...s,
      expenses: [...s.expenses, { ...exp, id: Date.now() + Math.floor(Math.random() * 1000) }],
    }));
  }, []);

  const updateExpense = useCallback((id: number, updates: Partial<Expense>) => {
    setState(s => ({
      ...s,
      expenses: s.expenses.map(e => e.id === id ? { ...e, ...updates } : e),
    }));
  }, []);

  const deleteExpense = useCallback((id: number) => {
    setState(s => ({ ...s, expenses: s.expenses.filter(e => e.id !== id) }));
  }, []);

  const addCategory = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed || state.cats.includes(trimmed)) return;
    setState(s => ({
      ...s,
      cats: [...s.cats, trimmed],
      catColors: { ...s.catColors, [trimmed]: 'linear-gradient(135deg,#8D6E63,#6D4C41)' },
    }));
  }, [state.cats]);

  const deleteCategory = useCallback((name: string) => {
    setState(s => ({
      ...s,
      cats: s.cats.filter(c => c !== name),
      expenses: s.expenses.filter(e => e.cat !== name),
    }));
  }, []);

  const addSavingsEntry = useCallback((entry: Omit<SavingsEntry, 'id'>) => {
    setState(s => ({
      ...s,
      savingsEntries: [...s.savingsEntries, { ...entry, id: Date.now() }],
    }));
  }, []);

  const addReminder = useCallback((rem: Omit<Reminder, 'id'>) => {
    setState(s => ({
      ...s,
      rems: [...s.rems, { ...rem, id: Date.now() }],
    }));
  }, []);

  const updateSettings = useCallback((updates: Partial<Pick<AppState, 'name' | 'brandText' | 'theme' | 'showAmounts' | 'budget'>>) => {
    setState(s => ({ ...s, ...updates }));
  }, []);

  return {
    state,
    setState,
    addExpense,
    updateExpense,
    deleteExpense,
    addCategory,
    deleteCategory,
    addSavingsEntry,
    addReminder,
    updateSettings,
  };
}
