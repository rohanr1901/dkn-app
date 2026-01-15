const BASE = 'http://localhost:4000';

export async function getPendingReviews() {
  const res = await fetch(`${BASE}/api/reviews/pending`);
  if (!res.ok) throw new Error('Failed to fetch pending reviews');
  return res.json();
}


export async function reviewAsset(id, decision, comment) {
  const res = await fetch(`${BASE}/api/assets/${id}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ decision, comment }),
  });
  if (!res.ok) throw new Error('Failed to submit review');
  return res.json();
}
