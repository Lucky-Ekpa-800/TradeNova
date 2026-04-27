import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, InvoiceDetail } from '../api';

export default function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<InvoiceDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [releasing, setReleasing] = useState(false);
  const [msg, setMsg] = useState('');

  const load = () => {
    if (!id) return;
    api.getInvoice(id)
      .then(setData)
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  async function release() {
    if (!id) return;
    setReleasing(true);
    try {
      await api.releaseEscrow(id);
      setMsg('Escrow released! Invoice marked as paid.');
      load();
    } catch (e: unknown) {
      setMsg(e instanceof Error ? e.message : 'Release failed');
    } finally {
      setReleasing(false);
    }
  }

  if (loading) return <div className="page"><div className="container"><p style={{ color: 'var(--muted)' }}>Loading…</p></div></div>;
  if (!data) return <div className="page"><div className="container"><p>Invoice not found.</p></div></div>;

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="page-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h1>Invoice #{data.id}</h1>
            <span className={`badge badge-${data.status}`}>{data.status}</span>
          </div>
        </div>

        {msg && <div className={`alert ${msg.includes('paid') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

        <div className="card" style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Invoice Details</h3>
          <div className="grid grid-2">
            <div className="stat"><span className="stat-label">Amount</span><span className="stat-value">${Number(data.amount).toLocaleString()}</span></div>
            <div className="stat"><span className="stat-label">Due Date</span><span className="stat-value" style={{ fontSize: '1rem' }}>{new Date(data.due_date).toLocaleDateString()}</span></div>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>Issuer Wallet</label>
              <span className="wallet-addr">{data.issuer_wallet}</span>
            </div>
            {data.investor_wallet && (
              <div className="form-group">
                <label>Investor Wallet</label>
                <span className="wallet-addr">{data.investor_wallet}</span>
              </div>
            )}
            {data.description && (
              <div className="form-group">
                <label>Description</label>
                <p style={{ color: 'var(--muted)' }}>{data.description}</p>
              </div>
            )}
          </div>
        </div>

        {data.escrow && (
          <div className="card" style={{ marginBottom: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Escrow</h3>
            <div className="grid grid-2">
              <div className="stat"><span className="stat-label">Status</span><span className={`badge badge-${data.escrow.status === 'locked' ? 'funded' : data.escrow.status === 'released' ? 'paid' : 'defaulted'}`}>{data.escrow.status}</span></div>
              <div className="stat"><span className="stat-label">Locked Amount</span><span className="stat-value">${Number(data.escrow.amount).toLocaleString()}</span></div>
            </div>
            {data.escrow.status === 'locked' && (
              <button className="btn btn-success" style={{ marginTop: '1rem' }} onClick={release} disabled={releasing}>
                {releasing ? 'Releasing…' : 'Release Escrow'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
