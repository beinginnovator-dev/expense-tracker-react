import { useState } from 'react';
import { Expense } from '../types';

interface Props {
  cats: string[];
  onAdd: (exp: Omit<Expense, 'id'>) => void;
  onAddCategory: (name: string) => void;
}

export default function ExpenseForm({ cats, onAdd, onAddCategory }: Props) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [cat, setCat] = useState(cats[0] || '');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [newCat, setNewCat] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!title.trim() || isNaN(num) || num <= 0) return;
    onAdd({ title: title.trim(), cat, amount: num, date });
    setTitle('');
    setAmount('');
  };

  const handleAddCat = () => {
    if (newCat.trim()) {
      onAddCategory(newCat);
      setCat(newCat.trim());
      setNewCat('');
    }
  };

  return (
    <form className="expense-form active" onSubmit={handleSubmit}>
      <h3>Add Expense</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        step="0.01"
        min="0"
        required
      />
      <select value={cat} onChange={e => setCat(e.target.value)}>
        {cats.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <button type="submit">Add Expense</button>

      <div style={{ marginTop: 12 }}>
        <input
          placeholder="New category"
          value={newCat}
          onChange={e => setNewCat(e.target.value)}
        />
        <button type="button" onClick={handleAddCat} className="ghost">Add Category</button>
      </div>
    </form>
  );
}
