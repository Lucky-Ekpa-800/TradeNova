import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';

export default function Navbar() {
  const { wallet, connect, disconnect } = useWallet();
  return (
    <nav>
      <div className="nav-inner">
        <Link to="/" className="logo">⬡ TradeNova</Link>
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/create">Create Invoice</Link>
          {wallet && <Link to="/profile">Profile</Link>}
          {wallet ? (
            <button className="btn btn-outline" onClick={disconnect}>
              {wallet.slice(0, 6)}…{wallet.slice(-4)} ✕
            </button>
          ) : (
            <button className="btn btn-primary" onClick={connect}>Connect Wallet</button>
          )}
        </div>
      </div>
    </nav>
  );
}
