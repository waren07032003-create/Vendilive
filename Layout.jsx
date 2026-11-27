import { NavLink, Outlet } from 'react-router-dom';
import { BarChart3, LayoutDashboard, LogOut, Package, Radio, Settings, ShoppingCart, Truck, Users, Wallet } from 'lucide-react';
import { supabase } from '../supabase';
import Logo from './Logo';

const NAV = [
  { to: '/', label: 'Accueil', Icon: LayoutDashboard, end: true },
  { to: '/produits', label: 'Produits', Icon: Package },
  { to: '/lives', label: 'Lives', Icon: Radio },
  { to: '/commandes', label: 'Commandes', Icon: ShoppingCart },
  { to: '/clients', label: 'Clients', Icon: Users },
  { to: '/paiements', label: 'Paiements', Icon: Wallet },
  { to: '/livraisons', label: 'Livraisons', Icon: Truck },
  { to: '/statistiques', label: 'Statistiques', Icon: BarChart3 },
  { to: '/parametres', label: 'Paramètres', Icon: Settings },
];

export default function Layout() {
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand"><Logo /> <span>VendiLive</span></div>
        {NAV.map(({ to, label, Icon, end }) => (
          <NavLink key={to} to={to} end={end} className="nav-link"><Icon size={20} /> {label}</NavLink>
        ))}
        <button className="nav-link out" onClick={() => supabase.auth.signOut()}><LogOut size={20} /> Déconnexion</button>
      </aside>
      <div className="main">
        <header className="top"><div className="brand"><Logo size={30} /> <span>VendiLive</span></div></header>
        <main className="content"><Outlet /></main>
      </div>
      <nav className="bottom" aria-label="Navigation">
        {NAV.map(({ to, label, Icon, end }) => (
          <NavLink key={to} to={to} end={end} className="tab"><Icon size={22} /><span>{label}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}
