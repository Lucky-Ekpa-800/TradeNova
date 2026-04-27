#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Env, String, Symbol};

#[contracttype]
#[derive(Clone)]
pub enum InvoiceStatus {
    Pending,
    Funded,
    Paid,
    Defaulted,
}

#[contracttype]
#[derive(Clone)]
pub struct Invoice {
    pub id: u64,
    pub issuer: String,
    pub amount: i128,
    pub due_date: u64,
    pub status: InvoiceStatus,
}

const INVOICE_COUNT: Symbol = symbol_short!("INV_CNT");

#[contract]
pub struct InvoiceContract;

#[contractimpl]
impl InvoiceContract {
    pub fn create(env: Env, issuer: String, amount: i128, due_date: u64) -> u64 {
        let id: u64 = env.storage().instance().get(&INVOICE_COUNT).unwrap_or(0) + 1;
        let invoice = Invoice {
            id,
            issuer,
            amount,
            due_date,
            status: InvoiceStatus::Pending,
        };
        env.storage().persistent().set(&id, &invoice);
        env.storage().instance().set(&INVOICE_COUNT, &id);
        id
    }

    pub fn get(env: Env, id: u64) -> Invoice {
        env.storage().persistent().get(&id).expect("Invoice not found")
    }

    pub fn mark_funded(env: Env, id: u64) {
        let mut invoice: Invoice = env.storage().persistent().get(&id).expect("Invoice not found");
        invoice.status = InvoiceStatus::Funded;
        env.storage().persistent().set(&id, &invoice);
    }

    pub fn mark_paid(env: Env, id: u64) {
        let mut invoice: Invoice = env.storage().persistent().get(&id).expect("Invoice not found");
        invoice.status = InvoiceStatus::Paid;
        env.storage().persistent().set(&id, &invoice);
    }

    pub fn mark_defaulted(env: Env, id: u64) {
        let mut invoice: Invoice = env.storage().persistent().get(&id).expect("Invoice not found");
        invoice.status = InvoiceStatus::Defaulted;
        env.storage().persistent().set(&id, &invoice);
    }
}
