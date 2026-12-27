import { useState } from 'react';
import { AppState } from '../types';

interface Props {
  state: AppState;
  onUpdate: (updates: Partial<Pick<AppState, 'name' | 'brandText' | 'theme' | 'showAmounts' | 'budget'>>) => void;
  onClose: () => void;
}

export default function SettingsModal({ state, onUpdate, onClose }: Props) {
  const [name, setName] = useState(state.name);
  const [brand, setBrand] = useState(state.brandText);
  const [theme, setTheme] = useState(state.theme);
  const [budget, setBudget] = useState(String(state.budget));
  const [showAmounts, setShowAmounts] = useState(state.showAmounts);

  const save = () => {
    onUpdate({
      name: name.trim() || 'User Name',
      brandText: brand.trim() || 'C&K',
      theme,
      showAmounts,
      budget: parseFloat(budget) || 0,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Settings</h3>
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} />
        <label>Brand</label>
        <input value={brand} onChange={e => setBrand(e.target.value)} />
        <label>Theme</label>
        <select value={theme} onChange={e => setTheme(e.target.value)}>
          <option value="matt">Matt</option>
          <option value="classic">Classic</option>
          <option value="black">Black</option>
          <option value="blue">Blue</option>
          <option value="neon">Neon</option>
          <option value="light">Light</option>
        </select>
        <label>Monthly Budget</label>
        <input type="number" value={budget} onChange={e => setBudget(e.target.value)} />
        <label>
          <input type="checkbox" checked={showAmounts} onChange={e => setShowAmounts(e.target.checked)} />
          Show amounts
        </label>
        <div className="modal-actions">
          <button onClick={save}>Save</button>
          <button className="ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
