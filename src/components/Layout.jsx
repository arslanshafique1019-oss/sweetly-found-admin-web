import { useState } from 'react';
import { Menu, CakeSlice } from 'lucide-react';
import Sidebar from './Sidebar';
import './Layout.css';

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="mobile-topbar">
        <button
          className="mobile-menu-btn"
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} strokeWidth={2} />
        </button>
        <div className="mobile-topbar-brand">
          <CakeSlice size={18} strokeWidth={2} />
          <span>Sweetly Found</span>
        </div>
      </header>

      <Sidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <main className="app-content">
        <div className="app-content-inner">{children}</div>
      </main>
    </div>
  );
}
