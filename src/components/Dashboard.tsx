import { AppState } from '../types';

interface Props {
  state: AppState;
}

export default function Dashboard({ state }: Props) {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthExpenses = state.expenses.filter(e => e.date.startsWith(currentMonth));
  const totalSpent = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = Math.max(0, state.budget - totalSpent);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h3 className="dashboard-title">Dashboard</h3>
      </div>
      <div className="dashboard-content">
        <div className="stat">
          <span>This Month Spent</span>
          <strong>₹{totalSpent.toFixed(2)}</strong>
        </div>
        <div className="stat">
          <span>Budget</span>
          <strong>₹{state.budget.toFixed(2)}</strong>
        </div>
        <div className="stat">
          <span>Remaining</span>
          <strong style={{ color: remaining < 0 ? '#c62828' : '#2E7D32' }}>₹{remaining.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  );
}
