import React, { useState } from 'react';
import { getCurrentUser } from '../api/authApi';
import { createAsset } from '../api/assetsApi';

const wrapperStyle = { maxWidth: 640, margin: '0 auto', padding: '1.5rem 1rem' };
const cardStyle = {
  backgroundColor: 'var(--color-card)',
  borderRadius: 16,
  padding: '1.5rem',
  boxShadow: '0 18px 40px rgba(15, 23, 42, 0.7)',
  border: '1px solid var(--color-primary-faint)',
  boxSizing: 'border-box'
};
const pageHeading = {
  fontFamily: 'var(--font-heading)',
  fontSize: '1.5rem',
  marginBottom: '0.75rem',
  color: '#e5e7eb'
};
const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  color: 'var(--color-muted)',
  marginBottom: '0.25rem'
};
const inputStyle = {
  width: '100%',
  padding: '0.6rem 0.75rem',
  borderRadius: 10,
  border: '1px solid var(--color-primary-faint)',
  backgroundColor: '#020617',
  color: 'var(--color-text)',
  boxSizing: 'border-box',
  marginBottom: '0.75rem',
  fontSize: '0.9rem'
};
const primaryButton = {
  width: '100%',
  padding: '0.7rem 0.8rem',
  borderRadius: 999,
  border: 'none',
  backgroundColor: 'var(--color-primary)',
  color: '#f9fafb',
  fontWeight: 600,
  fontSize: '0.95rem',
  cursor: 'pointer',
  marginTop: '0.25rem'
};

export default function UploadAsset() {
  const user = getCurrentUser();

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState('Template');
  const [link, setLink] = useState('');
  const [tags, setTags] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!user || user.role !== 'creator') {
    return (
      <div style={wrapperStyle}>
        <div style={cardStyle}>
          <h2 style={pageHeading}>Upload asset</h2>
          <p style={{ fontSize: '0.9rem' }}>
            You need to be signed in as a <strong>creator</strong> to upload knowledge assets.
          </p>
        </div>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    if (!title.trim() || !summary.trim()) {
      setMessage('Title and summary are required.');
      return;
    }

    const payload = {
      title: title.trim(),
      summary: summary.trim(),        
      category,
      link: link.trim(),
      tags: tags
        .split(',')
        .map(t => t.trim())
        .filter(Boolean),
      createdBy: user.name,
      status: 'pending'
    };

    try {
      setSubmitting(true);
      await createAsset(payload);
      setMessage('Asset submitted for review.');
      setTitle('');
      setSummary('');
      setLink('');
      setTags('');
    } catch (err) {
      setMessage('Upload failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={wrapperStyle}>
      <div style={cardStyle}>
        <h2 style={pageHeading}>Upload asset</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '0.7rem' }}>
          Submit a reusable template, checklist, or guide. Champions will review and validate the asset before it appears in search.
        </p>

        <form onSubmit={handleSubmit}>
          <label>
            <span style={labelStyle}>Title</span>
            <input
              style={inputStyle}
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Project kickoff checklist"
              required
            />
          </label>

          <label>
            <span style={labelStyle}>Summary</span>
            <textarea
              style={{ ...inputStyle, minHeight: 90, resize: 'vertical' }}
              value={summary}
              onChange={e => setSummary(e.target.value)}
              placeholder="Short description of when and how to use this asset"
              required
            />
          </label>

          <label>
            <span style={labelStyle}>Category</span>
            <select
              style={inputStyle}
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="Template">Template</option>
              <option value="Checklist">Checklist</option>
              <option value="Process">Process</option>
              <option value="Report">Report</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            <span style={labelStyle}>Link to file or location</span>
            <input
              style={inputStyle}
              value={link}
              onChange={e => setLink(e.target.value)}
              placeholder="Paste a URL (SharePoint, Google Drive, etc.)"
            />
          </label>

          <label>
            <span style={labelStyle}>Tags</span>
            <input
              style={inputStyle}
              value={tags}
              onChange={e => setTags(e.target.value)}
              placeholder="e.g. onboarding, hr, template"
            />
          </label>

          <button type="submit" style={primaryButton} disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit for review'}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: '0.8rem', fontSize: '0.85rem' }}>{message}</p>
        )}
      </div>
    </div>
  );
}
