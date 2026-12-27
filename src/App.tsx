import { useState } from 'react';
import { useExpenseStore } from './hooks/useExpenseStore';
import WalletCover from './components/WalletCover';
import Dashboard from './components/Dashboard';
import CategoryTiles from './components/CategoryTiles';
import ExpenseForm from './components/ExpenseForm';
import SettingsModal from './components/SettingsModal';
import './App.css';

export default function App() {
  const store = useExpenseStore();
  const [unlocked, setUnlocked] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (!unlocked) {
    return <WalletCover name={store.state.name} onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div className="app-container">
      <header className="topbar">
        <h2>E-Wallet</h2>
        <div className="topbar-actions">
          <button className="icon-btn" onClick={() => setShowSettings(true)}>⚙️</button>
          <button className="icon-btn" onClick={() => setUnlocked(false)}>🔒</button>
        </div>
      </header>

      {store.state.showDashboard && <Dashboard state={store.state} />}

      <CategoryTiles
        cats={store.state.cats}
        expenses={store.state.expenses}
        catColors={store.state.catColors}
        showAmounts={store.state.showAmounts}
        onDelete={store.deleteExpense}
        onDeleteCategory={store.deleteCategory}
      />

      <ExpenseForm
        cats={store.state.cats}
        onAdd={store.addExpense}
        onAddCategory={store.addCategory}
      />

      {showSettings && (
        <SettingsModal
          state={store.state}
          onUpdate={store.updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
