import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './StatCard.css';

export default function StatCard({ icon: Icon, label, value, delta, deltaDirection = 'up', tone = 'primary' }) {
  return (
    <div className="stat-card">
      <div className={`stat-card-icon stat-card-icon-${tone}`}>
        <Icon size={19} strokeWidth={2} />
      </div>
      <div className="stat-card-body">
        <span className="stat-card-label">{label}</span>
        <span className="stat-card-value">{value}</span>
        {delta && (
          <span className={`stat-card-delta stat-card-delta-${deltaDirection}`}>
            {deltaDirection === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
