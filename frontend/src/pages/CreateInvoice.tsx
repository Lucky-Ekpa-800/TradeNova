import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useWallet } from '../context/WalletContext';

export default function CreateInvoice() {
  const { wallet, connect } = useWallet();
  const navigate = useNavigate();
  const [form, setForm] = useState({ amount: '', due_date: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!wallet) return connect();
    setLoading(true);
    setError('');
    try {
      const inv = await api.createInvoice({
        issuer_wallet: wallet,
        amount: Number(form.amount),
        due_date: form.due_date,
        description: form.description,
      });
      navigate(`/invoice/${inv.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create invoice');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 520 }}>
        <div className="page-header">
          <h1>Create Invoice</h1>
          <p>Issue a new trade finance invoice</p>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="card">
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Issuer Wallet</label>
              <input value={wallet ?? ''} readOnly placeholder="Connect wallet first" />
            </div>
            <div className="form-group">
              <label>Amount (USD)</label>
              <input type="number" min="1" required value={form.amount} onChange={set('amount')} placeholder="50000" />
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input type="date" required value={form.due_date} onChange={set('due_date')} />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea rows={3} value={form.description} onChange={set('description')} placeholder="Invoice details…" />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
              {loading ? 'Creating…' : wallet ? 'Create Invoice' : 'Connect Wallet to Continue'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
