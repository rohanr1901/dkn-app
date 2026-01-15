import React, { useState } from 'react';
import { createAsset, submitAsset } from '../api/assetsApi';

export default function AssetForm() {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('template');
  const [workspace, setWorkspace] = useState('Global');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');
  const [createdId, setCreatedId] = useState(null);

  const inputStyle = {
    width: '100%',
    padding: '0.4rem 0.5rem',
    marginTop: '0.25rem',
    marginBottom: '0.75rem',
    borderRadius: 4,
    border: '1px solid #ccc',
    boxSizing: 'border-box'
  };

  async function handleCreate(e) {
    e.preventDefault();
    try {
      const asset = await createAsset({ title, type, workspace, content });
      setCreatedId(asset.id);
      setMessage(
        `Asset #${asset.id} created (DRAFT). Click "Submit" to send for review.`
      );
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleSubmit() {
    if (!createdId) return;
    try {
      const asset = await submitAsset(createdId);
      setMessage(
        `Asset #${asset.id} submitted for review (PENDING_REVIEW).`
      );
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <form onSubmit={handleCreate}>
      <label>
        Title
        <input
          style={inputStyle}
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </label>
      <br />
      <label>
        Type
        <select
          style={inputStyle}
          value={type}
          onChange={e => setType(e.target.value)}
        >
          <option value="template">Template</option>
          <option value="report">Report</option>
          <option value="guideline">Guideline</option>
          <option value="onboarding">Onboarding</option>
        </select>
      </label>
      <br />
      <label>
        Workspace
        <input
          style={inputStyle}
          value={workspace}
          onChange={e => setWorkspace(e.target.value)}
          required
        />
      </label>
      <br />
      <label>
        Content
        <textarea
          style={{ ...inputStyle, minHeight: 80 }}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      </label>
      <br />
      <button
        type="submit"
        style={{ padding: '0.4rem 0.75rem', marginRight: '0.5rem', borderRadius: 4 }}
      >
        Create Draft
      </button>
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!createdId}
        style={{ padding: '0.4rem 0.75rem', borderRadius: 4 }}
      >
        Submit for Review
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
