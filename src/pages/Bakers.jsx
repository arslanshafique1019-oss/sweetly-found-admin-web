import { useMemo, useState } from 'react';
import { Search, Plus, ChefHat, CheckCircle2, Clock3, Ban } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import BakerDetailPanel from '../components/BakerDetailPanel';
import { bakers } from '../data/mockData';
import '../components/shared.css';

function initials(name) {
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
}

export default function Bakers() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return bakers.filter((b) => {
      const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
      const matchesQuery =
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.shopName.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [statusFilter, query]);

  const counts = {
    active: bakers.filter((b) => b.status === 'active').length,
    pending: bakers.filter((b) => b.status === 'pending').length,
    suspended: bakers.filter((b) => b.status === 'suspended').length,
  };

  return (
    <>
      <PageHeader
        title="Baker management"
        subtitle="Review applications and manage baker accounts."
        actions={
          <button className="btn btn-primary">
            <Plus size={15} /> Invite baker
          </button>
        }
      />

      <div className="stats-grid">
        <StatCard icon={ChefHat} label="Total bakers" value={bakers.length} tone="primary" />
        <StatCard icon={CheckCircle2} label="Active" value={counts.active} tone="success" />
        <StatCard icon={Clock3} label="Pending review" value={counts.pending} tone="warning" />
        <StatCard icon={Ban} label="Suspended" value={counts.suspended} tone="info" />
      </div>

      <div className="toolbar">
        <div className="toolbar-filters">
          <div className="filter-input">
            <Search size={15} />
            <input
              type="text"
              placeholder="Search bakers or shop names..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
        <span className="cell-muted" style={{ fontSize: 13 }}>{filtered.length} results</span>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Baker</th>
                <th>Location</th>
                <th>Joined</th>
                <th>Orders</th>
                <th>Rating</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} onClick={() => setSelected(b)}>
                  <td>
                    <div className="avatar-cell">
                      <div className="avatar-circle">{initials(b.name)}</div>
                      <div>
                        <div className="cell-primary">{b.shopName}</div>
                        <div className="cell-muted" style={{ fontSize: 12 }}>{b.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="cell-muted">{b.location}</td>
                  <td className="cell-muted">{b.joined}</td>
                  <td>{b.totalOrders}</td>
                  <td>{b.rating > 0 ? `${b.rating} ★` : '—'}</td>
                  <td><StatusBadge status={b.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">No bakers match your filters.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>Showing {filtered.length} of {bakers.length} bakers</span>
          <div className="pagination-btns">
            <button className="page-btn active">1</button>
          </div>
        </div>
      </div>

      <BakerDetailPanel baker={selected} onClose={() => setSelected(null)} />
    </>
  );
}
