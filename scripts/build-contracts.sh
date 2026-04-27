#!/usr/bin/env bash
set -e

echo "==> Installing Rust toolchain..."
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable
source "$HOME/.cargo/env"

echo "==> Adding wasm32 target..."
rustup target add wasm32-unknown-unknown

echo "==> Installing soroban-cli..."
cargo install --locked soroban-cli

echo "==> Building contracts..."
cargo build --release --target wasm32-unknown-unknown

echo ""
echo "Compiled WASM files:"
find target/wasm32-unknown-unknown/release -name "*.wasm" | grep -v deps
echo ""
echo "Deploy with:"
echo "  soroban contract deploy --wasm target/wasm32-unknown-unknown/release/invoice.wasm --source <SECRET> --network testnet"
echo "  soroban contract deploy --wasm target/wasm32-unknown-unknown/release/escrow.wasm  --source <SECRET> --network testnet"
echo "  soroban contract deploy --wasm target/wasm32-unknown-unknown/release/reputation.wasm --source <SECRET> --network testnet"
