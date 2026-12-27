interface Props {
  name: string;
  onUnlock: () => void;
}

export default function WalletCover({ name, onUnlock }: Props) {
  return (
    <div className="wallet-cover" onClick={onUnlock}>
      <div className="wallet-box">
        <div className="wallet-logo">E-Wallet</div>
        <div className="wallet-name">{name}</div>
        <div className="wallet-smart">Smart Expense Tracker</div>
        <div className="tap-hint">Tap to open</div>
      </div>
    </div>
  );
}
