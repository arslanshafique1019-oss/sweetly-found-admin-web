import { X, User, ChefHat, Package } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { orderTimeline } from '../data/mockData';

export default function OrderDetailPanel({ order, onClose }) {
  if (!order) return null;
  return (
    <div className="panel-overlay" onClick={onClose}>
      <div className="side-panel" onClick={(e) => e.stopPropagation()}>
        <div className="side-panel-header">
          <div>
            <h3 style={{ fontSize: 16 }}>{order.id}</h3>
            <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginTop: 3 }}>{order.date}</p>
          </div>
          <button className="side-panel-close" onClick={onClose} aria-label="Close panel">
            <X size={16} />
          </button>
        </div>

        <div className="side-panel-body">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <StatusBadge status={order.status} />
            <StatusBadge status={order.payment} />
          </div>

          <div>
            <div className="section-title">Order</div>
            <div className="detail-row">
              <span className="detail-row-label"><Package size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Item</span>
              <span className="detail-row-value">{order.item}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label"><User size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Customer</span>
              <span className="detail-row-value">{order.customer}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label"><ChefHat size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Baker</span>
              <span className="detail-row-value">{order.baker}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">Amount</span>
              <span className="detail-row-value">${order.amount.toFixed(2)}</span>
            </div>
          </div>

          <div>
            <div className="section-title">Order timeline</div>
            <div className="timeline">
              {orderTimeline.map((step, idx) => (
                <div className="timeline-item" key={step.label}>
                  <div className="timeline-dot-wrap">
                    <div
                      className="timeline-dot"
                      style={{ background: step.done ? 'var(--color-success)' : 'var(--color-border-strong)' }}
                    />
                    {idx < orderTimeline.length - 1 && <div className="timeline-line" />}
                  </div>
                  <div className="timeline-content">
                    <span className="timeline-label">{step.label}</span>
                    <span className="timeline-time">{step.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary" style={{ flex: 1 }}>Contact customer</button>
            <button className="btn btn-danger-ghost" style={{ flex: 1 }}>Issue refund</button>
          </div>
        </div>
      </div>
    </div>
  );
}
