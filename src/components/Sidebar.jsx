import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  ChefHat,
  ShoppingBag,
  ShieldAlert,
  Wallet,
  Settings,
  CakeSlice,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/bakers', label: 'Bakers', icon: ChefHat },
  { to: '/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/moderation', label: 'Moderation', icon: ShieldAlert },
  { to: '/payments', label: 'Payments', icon: Wallet },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open = false, onClose = () => {} }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    onClose();
    navigate('/login', { replace: true });
  }

  return (
    <>
      {open && <div className="sidebar-scrim" onClick={onClose} />}
      <aside className={'sidebar' + (open ? ' sidebar-open' : '')}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <CakeSlice size={20} strokeWidth={2} />
          </div>
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">Sweetly Found</span>
            <span className="sidebar-brand-sub">Admin Console</span>
          </div>
          <button className="sidebar-close" type="button" aria-label="Close menu" onClick={onClose}>
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-nav-label">Platform</span>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                'sidebar-link' + (isActive ? ' sidebar-link-active' : '')
              }
            >
              <Icon size={18} strokeWidth={2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{user?.initials || 'AD'}</div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{user?.fullName || 'Admin'}</span>
              <span className="sidebar-user-role">{user?.role || 'Platform Admin'}</span>
            </div>
          </div>
          <button className="sidebar-logout" type="button" aria-label="Log out" onClick={handleLogout}>
            <LogOut size={16} strokeWidth={2} />
          </button>
        </div>
      </aside>
    </>
  );
}
