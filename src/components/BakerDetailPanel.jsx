import { X, Star, MapPin, Mail, Phone, Calendar, ShieldCheck } from 'lucide-react';
import StatusBadge from './StatusBadge';

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function BakerDetailPanel({ baker, onClose }) {
  if (!baker) return null;
  return (
    <div className="panel-overlay" onClick={onClose}>
      <div className="side-panel" onClick={(e) => e.stopPropagation()}>
        <div className="side-panel-header">
          <div className="avatar-cell">
            <div className="avatar-circle" style={{ width: 46, height: 46, fontSize: 15 }}>
              {initials(baker.name)}
            </div>
            <div>
              <h3 style={{ fontSize: 16 }}>{baker.name}</h3>
              <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>{baker.shopName}</p>
            </div>
          </div>
          <button className="side-panel-close" onClick={onClose} aria-label="Close panel">
            <X size={16} />
          </button>
        </div>

        <div className="side-panel-body">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <StatusBadge status={baker.status} />
            {baker.verification === 'verified' && (
              <span className="badge badge-info">
                <ShieldCheck size={12} style={{ marginRight: 2 }} />
                Verified
              </span>
            )}
          </div>

          <div>
            <div className="section-title">Contact</div>
            <div className="detail-row">
              <span className="detail-row-label"><Mail size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Email</span>
              <span className="detail-row-value">{baker.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label"><Phone size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Phone</span>
              <span className="detail-row-value">{baker.phone}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label"><MapPin size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Location</span>
              <span className="detail-row-value">{baker.location}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label"><Calendar size={13} style={{ marginRight: 6, verticalAlign: -2 }} />Joined</span>
              <span className="detail-row-value">{baker.joined}</span>
            </div>
          </div>

          <div>
            <div className="section-title">Performance</div>
            <div className="detail-row">
              <span className="detail-row-label">
                <Star size={13} style={{ marginRight: 6, verticalAlign: -2 }} />
                Rating
              </span>
              <span className="detail-row-value">{baker.rating > 0 ? `${baker.rating} (${baker.reviews} reviews)` : 'No reviews yet'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">Total orders</span>
              <span className="detail-row-value">{baker.totalOrders}</span>
            </div>
            <div className="detail-row">
              <span className="detail-row-label">Total earnings</span>
              <span className="detail-row-value">${baker.totalEarnings.toLocaleString()}</span>
            </div>
          </div>

          <div>
            <div className="section-title">Specialties</div>
            <div className="tag-row">
              {baker.specialties.map((s) => (
                <span className="tag" key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {baker.status === 'pending' ? (
              <>
                <button className="btn btn-primary" style={{ flex: 1 }}>Approve baker</button>
                <button className="btn btn-secondary" style={{ flex: 1 }}>Reject</button>
              </>
            ) : baker.status === 'suspended' ? (
              <button className="btn btn-primary" style={{ flex: 1 }}>Reinstate account</button>
            ) : (
              <>
                <button className="btn btn-secondary" style={{ flex: 1 }}>Message baker</button>
                <button className="btn btn-danger-ghost" style={{ flex: 1 }}>Suspend</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
