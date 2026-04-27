#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Env, String, Symbol};

#[contracttype]
#[derive(Clone)]
pub enum EscrowStatus {
    Locked,
    Released,
    Refunded,
}

#[contracttype]
#[derive(Clone)]
pub struct Escrow {
    pub invoice_id: u64,
    pub investor: String,
    pub amount: i128,
    pub status: EscrowStatus,
}

const ESCROW_COUNT: Symbol = symbol_short!("ESC_CNT");

#[contract]
pub struct EscrowContract;

#[contractimpl]
impl EscrowContract {
    pub fn lock(env: Env, invoice_id: u64, investor: String, amount: i128) -> u64 {
        let id: u64 = env.storage().instance().get(&ESCROW_COUNT).unwrap_or(0) + 1;
        let escrow = Escrow {
            invoice_id,
            investor,
            amount,
            status: EscrowStatus::Locked,
        };
        env.storage().persistent().set(&id, &escrow);
        env.storage().instance().set(&ESCROW_COUNT, &id);
        id
    }

    pub fn get(env: Env, id: u64) -> Escrow {
        env.storage().persistent().get(&id).expect("Escrow not found")
    }

    pub fn release(env: Env, id: u64) {
        let mut escrow: Escrow = env.storage().persistent().get(&id).expect("Escrow not found");
        escrow.status = EscrowStatus::Released;
        env.storage().persistent().set(&id, &escrow);
    }

    pub fn refund(env: Env, id: u64) {
        let mut escrow: Escrow = env.storage().persistent().get(&id).expect("Escrow not found");
        escrow.status = EscrowStatus::Refunded;
        env.storage().persistent().set(&id, &escrow);
    }
}
