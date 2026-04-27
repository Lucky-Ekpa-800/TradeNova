#![no_std]
use soroban_sdk::{contract, contractimpl, Env, String};

const DEFAULT_SCORE: i32 = 100;

#[contract]
pub struct ReputationContract;

#[contractimpl]
impl ReputationContract {
    pub fn get_score(env: Env, wallet: String) -> i32 {
        env.storage().persistent().get(&wallet).unwrap_or(DEFAULT_SCORE)
    }

    pub fn increase(env: Env, wallet: String, delta: i32) {
        let current: i32 = env.storage().persistent().get(&wallet).unwrap_or(DEFAULT_SCORE);
        env.storage().persistent().set(&wallet, &(current + delta));
    }

    pub fn decrease(env: Env, wallet: String, delta: i32) {
        let current: i32 = env.storage().persistent().get(&wallet).unwrap_or(DEFAULT_SCORE);
        let new_score = (current - delta).max(0);
        env.storage().persistent().set(&wallet, &new_score);
    }
}
