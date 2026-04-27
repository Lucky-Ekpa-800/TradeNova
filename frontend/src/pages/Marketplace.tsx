import { useEffect, useState } from 'react';
import { api, Invoice } from '../api';
import { useWallet } from '../context/WalletContext';

export default function Marketplace() {
  const { wallet, connect } = useWallet();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [funding, setFunding] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = () => {
    api.listInvoices()
      .then(all => setInvoices(all.filter(i => i.status === 'pending')))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  async function fund(invoice: Invoice) {
    if (!wallet) return connect();
    setFunding(invoice.id);
    setMsg('');
    try {
      await api.fundInvoice(invoice.id, wallet);
      setMsg(`Invoice #${invoice.id} funded successfully!`);
      load();
    } catch (e: unknown) {
      setMsg(e instanceof Error ? e.message : 'Funding failed');
    } finally {
      setFunding(null);
    }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Marketplace</h1>
          <p>Fund pending invoices and earn returns</p>
        </div>
        {msg && <div className={`alert ${msg.includes('success') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}
        {loading ? (
          <p style={{ color: 'var(--muted)' }}>Loading…</p>
        ) : invoices.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No pending invoices available.</p>
        ) : (
          <div className="grid grid-2">
            {invoices.map(inv => (
              <div className="card" key={inv.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="wallet-addr">{inv.issuer_wallet.slice(0, 8)}…</span>
                  <span className="badge badge-pending">pending</span>
                </div>
                <div className="stat" style={{ marginBottom: '0.75rem' }}>
                  <span className="stat-label">Amount</span>
                  <span className="stat-value">${Number(inv.amount).toLocaleString()}</span>
                </div>
                {inv.description && (
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{inv.description}</p>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
                    Due: {new Date(inv.due_date).toLocaleDateString()}
                  </span>
                  <button
                    className="btn btn-success"
                    disabled={funding === inv.id}
                    onClick={() => fund(inv)}
                  >
                    {funding === inv.id ? 'Funding…' : 'Fund Invoice'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
