import { Expense } from '../types';

interface Props {
  cats: string[];
  expenses: Expense[];
  catColors: Record<string, string>;
  showAmounts: boolean;
  onDelete: (id: number) => void;
  onDeleteCategory: (name: string) => void;
}

export default function CategoryTiles({ cats, expenses, catColors, showAmounts, onDelete, onDeleteCategory }: Props) {
  const currentMonth = new Date().toISOString().slice(0, 7);

  return (
    <div className="tiles">
      {cats.map(cat => {
        const catExpenses = expenses.filter(e => e.cat === cat && e.date.startsWith(currentMonth));
        const total = catExpenses.reduce((s, e) => s + e.amount, 0);
        const color = catColors[cat] || 'linear-gradient(135deg,#8D6E63,#6D4C41)';

        return (
          <div key={cat} className="tile" style={{ background: color }}>
            <div className="tile-center">
              <div className="tile-total">{showAmounts ? `₹${total.toFixed(0)}` : '••••'}</div>
              <div className="tile-name">{cat}</div>
            </div>
            <button className="close-tile" onClick={() => onDeleteCategory(cat)}>✕</button>
            <div className="expense-list">
              {catExpenses.slice(0, 3).map(e => (
                <div key={e.id} className="expense-item">
                  <span>{e.title}</span>
                  <span>₹{e.amount}</span>
                  <button className="danger" onClick={() => onDelete(e.id)}>X</button>
                </div>
              ))}
              {catExpenses.length > 3 && <div className="more">+{catExpenses.length - 3} more</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
