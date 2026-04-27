import { useEffect, useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { api, User, Invoice } from '../api';

export default function Profile() {
  const { wallet, connect } = useWallet();
  const [user, setUser] = useState<User | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    if (!wallet) return;
    api.getReputation(wallet).then(setUser);
    api.listInvoices().then(all => setInvoices(all.filter(i => i.issuer_wallet === wallet)));
  }, [wallet]);

  if (!wallet) {
    return (
      <div className="page">
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>Connect your wallet to view your profile.</p>
          <button className="btn btn-primary" onClick={connect}>Connect Wallet</button>
        </div>
      </div>
    );
  }

  const scoreColor = !user ? 'var(--muted)' : user.reputation_score >= 80 ? 'var(--success)' : user.reputation_score >= 50 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="page-header"><h1>Wallet Profile</h1></div>

        <div className="card" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <label>Wallet Address</label>
            <span className="wallet-addr">{wallet}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Reputation Score</span>
            <span className="stat-value" style={{ color: scoreColor }}>
              {user ? user.reputation_score : '—'} / 100+
            </span>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            My Invoices ({invoices.length})
          </h3>
          {invoices.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No invoices yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {invoices.map(inv => (
                <div key={inv.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>#{inv.id} — ${Number(inv.amount).toLocaleString()}</span>
                  <span className={`badge badge-${inv.status}`}>{inv.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
