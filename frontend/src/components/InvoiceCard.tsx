import { Link } from 'react-router-dom';
import type { Invoice } from '../api';

interface Props { invoice: Invoice; }

export default function InvoiceCard({ invoice }: Props) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <span className="wallet-addr">{invoice.issuer_wallet.slice(0, 8)}…</span>
        <span className={`badge badge-${invoice.status}`}>{invoice.status}</span>
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <div className="stat">
          <span className="stat-label">Amount</span>
          <span className="stat-value">${Number(invoice.amount).toLocaleString()}</span>
        </div>
      </div>
      {invoice.description && (
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          {invoice.description}
        </p>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
          Due: {new Date(invoice.due_date).toLocaleDateString()}
        </span>
        <Link to={`/invoice/${invoice.id}`} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}>
          View →
        </Link>
      </div>
    </div>
  );
}
