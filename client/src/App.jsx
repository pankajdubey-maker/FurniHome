import { Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Storefront from './pages/Storefront.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StoreProvider><Storefront /></StoreProvider>} />
      <Route path="/admin" element={<AuthProvider><Admin /></AuthProvider>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
