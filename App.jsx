import React, { useCallback, useEffect, useState } from 'react';
import { z } from 'zod';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const schema = z.object({
  fullName: z.string().trim().min(2, 'Enter at least 2 characters.').max(80, 'Name is too long.'),
  email: z.string().trim().email('Enter a valid email address.').max(120),
  role: z.string().trim().min(2, 'Choose or enter a role.').max(80),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(1000, 'Message is too long.')
});

const initial = { fullName: '', email: '', role: 'Frontend Intern', message: '' };

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');

  const loadApplications = useCallback(async () => {
    setLoading(true); setLoadError('');
    try {
      const query = status === 'all' ? '' : `?status=${encodeURIComponent(status)}`;
      const response = await fetch(`${API}/applications${query}`);
      if (!response.ok) throw new Error('Could not load applications.');
      const data = await response.json();
      setItems(data.items);
    } catch {
      setLoadError('We could not reach the application service. Check your connection and try again.');
    } finally { setLoading(false); }
  }, [status]);

  useEffect(() => { loadApplications(); }, [loadApplications]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
    setNotice('');
  }

  async function submit(event) {
    event.preventDefault(); setNotice('');
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const next = {};
      parsed.error.issues.forEach(issue => { next[issue.path[0]] = issue.message; });
      setErrors(next); return;
    }
    setErrors({}); setSubmitting(true);
    try {
      const response = await fetch(`${API}/applications`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 429) throw new Error('Too many requests. Please wait a moment and try again.');
        if (response.status === 400 && data.errors) {
          const next = {}; data.errors.forEach(e => { next[e.field] = e.message; }); setErrors(next);
          throw new Error('Please correct the highlighted fields.');
        }
        throw new Error(data.message || 'Submission failed. Please try again.');
      }
      setForm(initial); setNotice('Application submitted successfully.');
      await loadApplications();
    } catch (error) { setNotice(error.message || 'Unable to submit. Please retry.'); }
    finally { setSubmitting(false); }
  }

  return <main className="shell">
    <header className="hero">
      <div className="eyebrow">CAREERS · APPLICATION PORTAL</div>
      <h1>Make your next move.</h1>
      <p>Explore current applications and send a secure internship application.</p>
      <span className="secure">● Secure connection demo</span>
    </header>

    <section className="panel">
      <div className="section-heading"><div><span className="eyebrow">LIVE API DATA</span><h2>Recent applications</h2></div>
        <label className="filter">Filter <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="all">All statuses</option><option value="pending">Pending</option><option value="review">In review</option><option value="accepted">Accepted</option>
        </select></label>
      </div>
      {loading ? <p className="state" role="status">Loading applications…</p> :
        loadError ? <div className="state error" role="alert"><p>{loadError}</p><button onClick={loadApplications}>Retry</button></div> :
        items.length === 0 ? <p className="state">No applications found for this filter.</p> :
        <div className="table-wrap"><table><thead><tr><th>Applicant</th><th>Role</th><th>Status</th><th>Submitted</th></tr></thead>
          <tbody>{items.map(item => <tr key={item.id}><td>{item.fullName}</td><td>{item.role}</td><td><span className={`pill ${item.status}`}>{item.status}</span></td><td>{new Date(item.createdAt).toLocaleDateString()}</td></tr>)}</tbody>
        </table></div>}
    </section>

    <section className="panel form-panel">
      <span className="eyebrow">GET STARTED</span><h2>Internship application</h2>
      <p className="muted">Fields are checked in your browser and validated again by the API.</p>
      <form onSubmit={submit} noValidate>
        <div className="grid">
          <label>Full name<input name="fullName" value={form.fullName} onChange={updateField} maxLength="80" autoComplete="name" aria-invalid={!!errors.fullName} />{errors.fullName && <small>{errors.fullName}</small>}</label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={updateField} maxLength="120" autoComplete="email" aria-invalid={!!errors.email} />{errors.email && <small>{errors.email}</small>}</label>
        </div>
        <label>Interested role<input name="role" value={form.role} onChange={updateField} maxLength="80" />{errors.role && <small>{errors.role}</small>}</label>
        <label>Why are you interested?<textarea name="message" rows="4" value={form.message} onChange={updateField} maxLength="1000" />{errors.message && <small>{errors.message}</small>}</label>
        <div className="form-footer"><button className="primary" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit application'}</button><span className="muted">Your details are sent to the demo API.</span></div>
        {notice && <p className={notice.includes('successfully') ? 'success' : 'notice'} role="status">{notice}</p>}
      </form>
    </section>
    <footer>Secure Application Integration · Internship project demo</footer>
  </main>;
}
