import { createContext, useContext, useState, ReactNode } from 'react';

interface WalletCtx {
  wallet: string | null;
  connect: () => void;
  disconnect: () => void;
}

const WalletContext = createContext<WalletCtx>({ wallet: null, connect: () => {}, disconnect: () => {} });

// Mock: generates a deterministic-looking Stellar public key
function mockPublicKey() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let key = 'G';
  for (let i = 0; i < 55; i++) key += chars[Math.floor(Math.random() * chars.length)];
  return key;
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<string | null>(
    () => localStorage.getItem('wallet')
  );

  const connect = () => {
    const key = mockPublicKey();
    localStorage.setItem('wallet', key);
    setWallet(key);
  };

  const disconnect = () => {
    localStorage.removeItem('wallet');
    setWallet(null);
  };

  return (
    <WalletContext.Provider value={{ wallet, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => useContext(WalletContext);
