import { useState } from 'react';
import { ShieldAlert, Tag, Plus, CheckCircle2, XCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { flaggedListings, categories } from '../data/mockData';
import '../components/shared.css';

export default function Moderation() {
  const [activeTab, setActiveTab] = useState('flagged');

  return (
    <>
      <PageHeader title="Moderation & categories" subtitle="Review flagged listings and manage marketplace categories." />

      <div className="stats-grid stats-grid-3">
        <StatCard icon={ShieldAlert} label="Open reports" value={flaggedListings.length} tone="warning" />
        <StatCard icon={Tag} label="Active categories" value={categories.filter((c) => c.status === 'active').length} tone="primary" />
        <StatCard icon={CheckCircle2} label="Resolved this week" value={14} tone="success" />
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
        <button
          className={`btn ${activeTab === 'flagged' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('flagged')}
        >
          Flagged listings
        </button>
        <button
          className={`btn ${activeTab === 'categories' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('categories')}
        >
          Categories
        </button>
      </div>

      {activeTab === 'flagged' ? (
        <div className="card">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Listing</th>
                  <th>Baker</th>
                  <th>Reason</th>
                  <th>Reported by</th>
                  <th>Date</th>
                  <th>Severity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {flaggedListings.map((f) => (
                  <tr key={f.id}>
                    <td className="cell-primary">{f.title}</td>
                    <td className="cell-muted">{f.baker}</td>
                    <td className="cell-muted">{f.reason}</td>
                    <td className="cell-muted">{f.reportedBy}</td>
                    <td className="cell-muted">{f.date}</td>
                    <td><StatusBadge status={f.severity} /></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="icon-btn" title="Approve listing">
                          <CheckCircle2 size={15} />
                        </button>
                        <button className="icon-btn" title="Remove listing">
                          <XCircle size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Marketplace categories</h3>
              <p>Categories bakers can list products under</p>
            </div>
            <button className="btn btn-primary btn-sm">
              <Plus size={14} /> Add category
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Listings</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id}>
                    <td className="cell-primary">{c.name}</td>
                    <td className="cell-muted">{c.items} items</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <button className="btn btn-secondary btn-sm">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
