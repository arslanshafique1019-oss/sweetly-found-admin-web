import { Bell, Search } from 'lucide-react';
import './PageHeader.css';

export default function PageHeader({ title, subtitle, actions }) {
  return (
    <header className="page-header">
      <div>
        <h1 className="page-header-title">{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      </div>
      <div className="page-header-actions">
        <div className="page-header-search">
          <Search size={16} strokeWidth={2} />
          <input type="text" placeholder="Search..." />
        </div>
        <button className="page-header-bell" type="button" aria-label="Notifications">
          <Bell size={18} strokeWidth={2} />
          <span className="page-header-bell-dot" />
        </button>
        {actions}
      </div>
    </header>
  );
}
