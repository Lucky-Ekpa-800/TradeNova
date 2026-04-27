import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CreateInvoice from './pages/CreateInvoice';
import Marketplace from './pages/Marketplace';
import InvoiceDetail from './pages/InvoiceDetail';
import Profile from './pages/Profile';
import './styles.css';

export default function App() {
  return (
    <WalletProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateInvoice />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/invoice/:id" element={<InvoiceDetail />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </WalletProvider>
  );
}
