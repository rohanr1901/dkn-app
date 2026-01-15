const BASE = 'http://localhost:4000';

export async function createAsset(payload) {
  const res = await fetch(`${BASE}/api/assets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to create asset');
  return res.json();
}

export async function submitAsset(id) {
  const res = await fetch(`${BASE}/api/assets/${id}/submit`, {
    method: 'PUT',
  });
  if (!res.ok) throw new Error('Failed to submit asset');
  return res.json();
}

export async function searchAssets(q = '', status = 'VALIDATED') {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (status) params.set('status', status);
  const res = await fetch(`${BASE}/api/assets?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch assets');
  return res.json();
}

export async function getAsset(id) {
  const res = await fetch(`${BASE}/api/assets/${id}`);
  if (!res.ok) throw new Error('Failed to fetch asset');
  return res.json();
}

export async function rateAsset(id, score, comment) {
  const res = await fetch(`${BASE}/api/assets/${id}/ratings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ score, comment }),
  });
  if (!res.ok) throw new Error('Failed to rate asset');
  return res.json();
}
