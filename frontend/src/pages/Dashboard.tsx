import { useEffect, useState } from 'react';
import { api, Invoice } from '../api';
import InvoiceCard from '../components/InvoiceCard';

export default function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.listInvoices()
      .then(setInvoices)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: invoices.length,
    pending: invoices.filter(i => i.status === 'pending').length,
    funded: invoices.filter(i => i.status === 'funded').length,
    paid: invoices.filter(i => i.status === 'paid').length,
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Overview of all trade finance invoices</p>
        </div>

        <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
          {[
            { label: 'Total Invoices', value: stats.total },
            { label: 'Pending', value: stats.pending },
            { label: 'Funded', value: stats.funded },
            { label: 'Paid', value: stats.paid },
          ].map(s => (
            <div className="card stat" key={s.label}>
              <span className="stat-label">{s.label}</span>
              <span className="stat-value">{s.value}</span>
            </div>
          ))}
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {loading ? (
          <p style={{ color: 'var(--muted)' }}>Loading invoices…</p>
        ) : invoices.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No invoices yet. <a href="/create">Create one →</a></p>
        ) : (
          <div className="grid grid-2">
            {invoices.map(inv => <InvoiceCard key={inv.id} invoice={inv} />)}
          </div>
        )}
      </div>
    </div>
  );
}
