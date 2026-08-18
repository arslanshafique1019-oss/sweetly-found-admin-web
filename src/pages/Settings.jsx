import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import '../components/shared.css';

function Toggle({ defaultChecked }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="switch">
      <input type="checkbox" checked={checked} onChange={() => setChecked((c) => !c)} />
      <span className="switch-track" />
    </label>
  );
}

export default function Settings() {
  return (
    <>
      <PageHeader
        title="Platform settings"
        subtitle="Configure marketplace rules, fees, and notifications."
        actions={<button className="btn btn-primary">Save changes</button>}
      />

      <div className="section-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="card">
          <div className="card-header">
            <div>
              <h3>General</h3>
              <p>Basic platform information</p>
            </div>
          </div>
          <div className="card-body">
            <div className="form-grid">
              <div className="form-field">
                <label>Platform name</label>
                <input type="text" defaultValue="Sweetly Found" />
              </div>
              <div className="form-field">
                <label>Support email</label>
                <input type="email" defaultValue="support@sweetlyfound.com" />
              </div>
              <div className="form-field">
                <label>Default currency</label>
                <select defaultValue="USD">
                  <option>USD</option>
                  <option>CAD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
              <div className="form-field">
                <label>Time zone</label>
                <select defaultValue="pst">
                  <option value="pst">Pacific Time (PT)</option>
                  <option value="mst">Mountain Time (MT)</option>
                  <option value="cst">Central Time (CT)</option>
                  <option value="est">Eastern Time (ET)</option>
                </select>
              </div>
              <div className="form-field form-field-full">
                <label>Platform description</label>
                <textarea rows={3} defaultValue="A marketplace connecting home bakers with local customers." />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Fees & payouts</h3>
              <p>Commission and payout schedule</p>
            </div>
          </div>
          <div className="card-body">
            <div className="form-grid">
              <div className="form-field">
                <label>Platform commission (%)</label>
                <input type="number" defaultValue="12" />
              </div>
              <div className="form-field">
                <label>Payout schedule</label>
                <select defaultValue="weekly">
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div className="form-field">
                <label>Minimum payout amount</label>
                <input type="number" defaultValue="25" />
              </div>
              <div className="form-field">
                <label>Refund window (days)</label>
                <input type="number" defaultValue="7" />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Notifications</h3>
              <p>Choose what triggers an admin alert</p>
            </div>
          </div>
          <div className="card-body">
            <div className="toggle-row">
              <div className="toggle-row-text">
                <span className="toggle-row-title">New baker applications</span>
                <span className="toggle-row-desc">Notify when a new baker submits an application</span>
              </div>
              <Toggle defaultChecked />
            </div>
            <div className="toggle-row">
              <div className="toggle-row-text">
                <span className="toggle-row-title">Flagged listings</span>
                <span className="toggle-row-desc">Notify when a listing is auto-flagged or reported</span>
              </div>
              <Toggle defaultChecked />
            </div>
            <div className="toggle-row">
              <div className="toggle-row-text">
                <span className="toggle-row-title">Failed payouts</span>
                <span className="toggle-row-desc">Notify when a baker payout fails to process</span>
              </div>
              <Toggle defaultChecked />
            </div>
            <div className="toggle-row">
              <div className="toggle-row-text">
                <span className="toggle-row-title">Weekly summary email</span>
                <span className="toggle-row-desc">Send a weekly digest of platform activity</span>
              </div>
              <Toggle />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Access & security</h3>
              <p>Admin team permissions</p>
            </div>
          </div>
          <div className="card-body">
            <div className="toggle-row">
              <div className="toggle-row-text">
                <span className="toggle-row-title">Require two-factor authentication</span>
                <span className="toggle-row-desc">Require 2FA for all admin accounts</span>
              </div>
              <Toggle defaultChecked />
            </div>
            <div className="toggle-row">
              <div className="toggle-row-text">
                <span className="toggle-row-title">Auto-suspend after policy violations</span>
                <span className="toggle-row-desc">Suspend bakers automatically after 3 verified violations</span>
              </div>
              <Toggle />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
