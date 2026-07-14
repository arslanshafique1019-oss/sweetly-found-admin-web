import './StatusBadge.css';

const STATUS_MAP = {
  active: { label: 'Active', tone: 'success' },
  pending: { label: 'Pending', tone: 'pending' },
  suspended: { label: 'Suspended', tone: 'danger' },
  verified: { label: 'Verified', tone: 'success' },
  delivered: { label: 'Delivered', tone: 'success' },
  in_progress: { label: 'In Progress', tone: 'info' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
  paid: { label: 'Paid', tone: 'success' },
  unpaid: { label: 'Unpaid', tone: 'pending' },
  refunded: { label: 'Refunded', tone: 'info' },
  completed: { label: 'Completed', tone: 'success' },
  processing: { label: 'Processing', tone: 'info' },
  failed: { label: 'Failed', tone: 'danger' },
  high: { label: 'High', tone: 'danger' },
  medium: { label: 'Medium', tone: 'pending' },
  low: { label: 'Low', tone: 'info' },
  inactive: { label: 'Inactive', tone: 'neutral' },
};

export default function StatusBadge({ status }) {
  const meta = STATUS_MAP[status] || { label: status, tone: 'neutral' };
  return <span className={`badge badge-${meta.tone}`}>{meta.label}</span>;
}
