import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from '@/pages/home';
import { AdminLayout } from '@/components/admin/admin-layout';
import AdminOverview from '@/pages/admin/overview';
import AdminSales from '@/pages/admin/sales';
import AdminInventory from '@/pages/admin/inventory';
import AdminUsers from '@/pages/admin/users';
import LoginPage from '@/pages/login';
import { RequireAuth } from '@/components/auth/require-auth';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="vendas" element={<AdminSales />} />
          <Route path="estoque" element={<AdminInventory />} />
          <Route path="usuarios" element={<AdminUsers />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
