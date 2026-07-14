import { ChefHat, ShoppingBag, DollarSign, Clock3, UserPlus, ShieldAlert, CreditCard, XCircle } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { bakers, orders, revenueTrend, recentActivity } from '../data/mockData';
import '../components/shared.css';

const activityIcon = {
  baker: UserPlus,
  order: ShoppingBag,
  flag: ShieldAlert,
  payment: CreditCard,
};

export default function Dashboard() {
  const activeBakers = bakers.filter((b) => b.status === 'active').length;
  const pendingBakers = bakers.filter((b) => b.status === 'pending').length;
  const activeOrders = orders.filter((o) => o.status === 'in_progress' || o.status === 'pending').length;
  const totalRevenue = revenueTrend.reduce((sum, m) => sum + m.revenue, 0);

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Here's what's happening across Sweetly Found today."
        actions={<button className="btn btn-primary">Export report</button>}
      />

      <div className="stats-grid">
        <StatCard icon={ChefHat} label="Active bakers" value={activeBakers} delta="+4 this week" tone="primary" />
        <StatCard icon={ShoppingBag} label="Active orders" value={activeOrders} delta="+12% vs last week" tone="info" />
        <StatCard icon={DollarSign} label="Revenue (6 mo)" value={`$${totalRevenue.toLocaleString()}`} delta="+8.3%" tone="success" />
        <StatCard icon={Clock3} label="Pending approvals" value={pendingBakers} delta="-2 vs yesterday" deltaDirection="down" tone="warning" />
      </div>

      <div className="section-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Revenue trend</h3>
              <p>Gross marketplace revenue, last 6 months</p>
            </div>
          </div>
          <div className="card-body" style={{ paddingLeft: 6, paddingRight: 16 }}>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueTrend} margin={{ top: 6, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7a0d3d" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#7a0d3d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#eceef0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#9aa0a6' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#9aa0a6' }} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: '1px solid #e9eaec', fontSize: 12.5 }}
                  formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#7a0d3d" strokeWidth={2.5} fill="url(#revenueFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Recent activity</h3>
              <p>Latest platform events</p>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 8, paddingBottom: 8 }}>
            <div className="timeline">
              {recentActivity.map((item, idx) => {
                const Icon = activityIcon[item.type] || ShoppingBag;
                return (
                  <div className="timeline-item" key={item.id}>
                    <div className="timeline-dot-wrap">
                      <div className="timeline-dot" style={{ background: 'var(--color-blush-dark)' }} />
                      {idx < recentActivity.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="timeline-content">
                      <span className="timeline-label" style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Icon size={13} color="var(--color-primary)" />
                        {item.text}
                      </span>
                      <span className="timeline-time">{item.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-header">
          <div>
            <h3>Top bakers this month</h3>
            <p>Ranked by completed order volume</p>
          </div>
          <button className="btn btn-secondary btn-sm">View all</button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Baker</th>
                <th>Location</th>
                <th>Orders</th>
                <th>Rating</th>
                <th>Earnings</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bakers
                .slice()
                .sort((a, b) => b.totalOrders - a.totalOrders)
                .slice(0, 5)
                .map((b) => (
                  <tr key={b.id}>
                    <td>
                      <div className="avatar-cell">
                        <div className="avatar-circle">
                          {b.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <div className="cell-primary">{b.shopName}</div>
                          <div className="cell-muted" style={{ fontSize: 12 }}>{b.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="cell-muted">{b.location}</td>
                    <td>{b.totalOrders}</td>
                    <td>{b.rating > 0 ? `${b.rating} ★` : '—'}</td>
                    <td>${b.totalEarnings.toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${b.status === 'active' ? 'success' : b.status === 'pending' ? 'pending' : 'danger'}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
