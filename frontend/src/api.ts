const BASE = '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  return res.json();
}

export const api = {
  listInvoices: () => request<Invoice[]>('/invoice/list'),
  getInvoice: (id: string) => request<InvoiceDetail>(`/invoice/${id}`),
  createInvoice: (data: CreateInvoicePayload) =>
    request<Invoice>('/invoice/create', { method: 'POST', body: JSON.stringify(data) }),
  fundInvoice: (invoice_id: string, investor_wallet: string) =>
    request('/invoice/fund', { method: 'POST', body: JSON.stringify({ invoice_id, investor_wallet }) }),
  releaseEscrow: (invoice_id: string) =>
    request('/escrow/release', { method: 'POST', body: JSON.stringify({ invoice_id }) }),
  getReputation: (wallet: string) => request<User>(`/reputation/${wallet}`),
};

export interface Invoice {
  id: string;
  issuer_wallet: string;
  investor_wallet?: string;
  amount: number;
  due_date: string;
  description: string;
  status: 'pending' | 'funded' | 'paid' | 'defaulted';
  created_at: string;
}

export interface Escrow {
  id: string;
  invoice_id: string;
  investor_wallet: string;
  amount: number;
  status: 'locked' | 'released' | 'refunded';
}

export interface InvoiceDetail extends Invoice {
  escrow: Escrow | null;
}

export interface User {
  id: string;
  wallet: string;
  reputation_score: number;
}

export interface CreateInvoicePayload {
  issuer_wallet: string;
  amount: number;
  due_date: string;
  description?: string;
}
