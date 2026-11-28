import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { configured } from './supabase';
import Layout from './components/Layout';
import { Loading } from './components/ui';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Lives from './pages/Lives';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Payments from './pages/Payments';
import Deliveries from './pages/Deliveries';
import Stats from './pages/Stats';
import SettingsPage from './pages/Settings';

function Protected() {
  const { session, ready } = useAuth();
  if (!ready) return <div className="center"><Loading /></div>;
  return session ? <Layout /> : <Navigate to="/connexion" replace />;
}

export default function App() {
  if (!configured) {
    return (
      <div className="center"><div className="card" style={{ maxWidth: 460 }}>
        <h1>Configuration manquante</h1>
        <p>Ajoute les variables <code>VITE_SUPABASE_URL</code> et <code>VITE_SUPABASE_ANON_KEY</code> (voir le README), puis relance l’application.</p>
      </div></div>
    );
  }
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/connexion" element={<Auth mode="login" />} />
          <Route path="/inscription" element={<Auth mode="register" />} />
          <Route element={<Protected />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/produits" element={<Products />} />
            <Route path="/lives" element={<Lives />} />
            <Route path="/commandes" element={<Orders />} />
            <Route path="/clients" element={<Customers />} />
            <Route path="/paiements" element={<Payments />} />
            <Route path="/livraisons" element={<Deliveries />} />
            <Route path="/statistiques" element={<Stats />} />
            <Route path="/parametres" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
