import { Wallet, TrendingUp, ArrowDownToLine, AlertCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { transactions, payoutRequests } from '../data/mockData';
import '../components/shared.css';

export default function Payments() {
  const totalPayouts = transactions
    .filter((t) => t.type === 'payout' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  const pendingAmount = payoutRequests.reduce((sum, p) => sum + p.amount, 0);

  return (
    <>
      <PageHeader
        title="Payments & payouts"
        subtitle="Monitor transactions and manage baker payouts."
        actions={<button className="btn btn-primary">Run payouts</button>}
      />

      <div className="stats-grid">
        <StatCard icon={Wallet} label="Paid out (30d)" value={`$${totalPayouts.toLocaleString()}`} tone="primary" />
        <StatCard icon={TrendingUp} label="Platform revenue" value="$4,820" delta="+6.2%" tone="success" />
        <StatCard icon={ArrowDownToLine} label="Pending payouts" value={`$${pendingAmount.toLocaleString()}`} tone="warning" />
        <StatCard icon={AlertCircle} label="Failed transactions" value={transactions.filter((t) => t.status === 'failed').length} tone="info" />
      </div>

      <div className="section-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Transaction history</h3>
              <p>Payouts and refunds across the platform</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Baker</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id}>
                    <td className="cell-primary">{t.id}</td>
                    <td className="cell-muted">{t.baker}</td>
                    <td style={{ textTransform: 'capitalize' }}>{t.type}</td>
                    <td style={{ color: t.amount < 0 ? 'var(--color-danger)' : 'var(--color-text)' }}>
                      {t.amount < 0 ? '-' : ''}${Math.abs(t.amount).toFixed(2)}
                    </td>
                    <td className="cell-muted">{t.method}</td>
                    <td className="cell-muted">{t.date}</td>
                    <td><StatusBadge status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Payout requests</h3>
              <p>Awaiting approval</p>
            </div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {payoutRequests.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 14px',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div>
                  <div className="cell-primary" style={{ fontSize: 13.5 }}>{p.baker}</div>
                  <div className="cell-muted" style={{ fontSize: 12 }}>Requested {p.requested}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="cell-primary" style={{ fontSize: 13.5 }}>${p.amount.toFixed(2)}</div>
                  <button className="btn btn-primary btn-sm" style={{ marginTop: 6 }}>Approve</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
