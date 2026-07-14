import { useMemo, useState } from 'react';
import { Search, ShoppingBag, Clock3, Truck, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import OrderDetailPanel from '../components/OrderDetailPanel';
import { orders } from '../data/mockData';
import '../components/shared.css';

export default function Orders() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
      const matchesQuery =
        o.customer.toLowerCase().includes(query.toLowerCase()) ||
        o.id.toLowerCase().includes(query.toLowerCase()) ||
        o.baker.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [statusFilter, query]);

  const counts = {
    pending: orders.filter((o) => o.status === 'pending').length,
    in_progress: orders.filter((o) => o.status === 'in_progress').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
  };

  return (
    <>
      <PageHeader title="Order management" subtitle="Track and manage orders across all bakers." />

      <div className="stats-grid">
        <StatCard icon={ShoppingBag} label="Total orders" value={orders.length} tone="primary" />
        <StatCard icon={Clock3} label="Pending" value={counts.pending} tone="warning" />
        <StatCard icon={Truck} label="In progress" value={counts.in_progress} tone="info" />
        <StatCard icon={CheckCircle2} label="Delivered" value={counts.delivered} tone="success" />
      </div>

      <div className="toolbar">
        <div className="toolbar-filters">
          <div className="filter-input">
            <Search size={15} />
            <input
              type="text"
              placeholder="Search by order, customer, or baker..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <span className="cell-muted" style={{ fontSize: 13 }}>{filtered.length} results</span>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Baker</th>
                <th>Item</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} onClick={() => setSelected(o)}>
                  <td className="cell-primary">{o.id}</td>
                  <td>{o.customer}</td>
                  <td className="cell-muted">{o.baker}</td>
                  <td className="cell-muted">{o.item}</td>
                  <td>${o.amount.toFixed(2)}</td>
                  <td className="cell-muted">{o.date}</td>
                  <td><StatusBadge status={o.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">No orders match your filters.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>Showing {filtered.length} of {orders.length} orders</span>
          <div className="pagination-btns">
            <button className="page-btn active">1</button>
          </div>
        </div>
      </div>

      <OrderDetailPanel order={selected} onClose={() => setSelected(null)} />
    </>
  );
}
