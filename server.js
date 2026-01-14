const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory stores (reset when server restarts)
let assets = [];
let reviews = [];
let ratings = [];
let nextAssetId = 1;
let nextReviewId = 1;
let nextRatingId = 1;

// Helper to compute average rating
function computeAvgRating(assetId) {
  const rs = ratings.filter(r => r.assetId === assetId);
  if (rs.length === 0) return null;
  const sum = rs.reduce((acc, r) => acc + r.score, 0);
  return sum / rs.length;
}

// Create asset (DRAFT)
app.post('/api/assets', (req, res) => {
  const { title, type, workspace, content } = req.body;
  if (!title || !type || !workspace) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  const asset = {
    id: nextAssetId++,
    title,
    type,
    workspace,
    content: content || '',
    status: 'DRAFT',            // DRAFT | PENDING_REVIEW | VALIDATED | REJECTED
    createdAt: new Date(),
  };
  assets.push(asset);
  res.status(201).json(asset);
});

// Submit asset for review
app.put('/api/assets/:id/submit', (req, res) => {
  const id = Number(req.params.id);
  const asset = assets.find(a => a.id === id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  if (asset.status !== 'DRAFT') {
    return res.status(400).json({ message: 'Only DRAFT assets can be submitted' });
  }
  asset.status = 'PENDING_REVIEW';
  res.json(asset);
});


// Get single asset (with ratings + avgRating)
app.get('/api/assets/:id', (req, res) => {
  const id = Number(req.params.id);
  const asset = assets.find(a => a.id === id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });

  const assetRatings = ratings.filter(r => r.assetId === id);
  const avgRating = computeAvgRating(id);

  res.json({
    ...asset,
    ratings: assetRatings,
    avgRating,
  });
});

// Search/list assets (optionally by q and status)
app.get('/api/assets', (req, res) => {
  const { q, status } = req.query;
  let result = [...assets];

  if (status) {
    result = result.filter(a => a.status === status);
  }
  if (q) {
    const term = q.toLowerCase();
    result = result.filter(a =>
      a.title.toLowerCase().includes(term) ||
      a.content.toLowerCase().includes(term)
    );
  }

  // Attach avgRating to each asset
  result = result.map(a => ({
    ...a,
    avgRating: computeAvgRating(a.id),
  }));

  res.json(result);
});

// Get pending reviews (PENDING_REVIEW assets)
app.get('/api/reviews/pending', (req, res) => {
  const pending = assets.filter(a => a.status === 'PENDING_REVIEW');
  res.json(pending);
});


// Champion reviews an asset
app.post('/api/assets/:id/reviews', (req, res) => {
  const id = Number(req.params.id);
  const { decision, comment } = req.body; // APPROVED | REJECTED | UPDATE_REQUIRED

  const asset = assets.find(a => a.id === id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  if (asset.status !== 'PENDING_REVIEW') {
    return res.status(400).json({ message: 'Asset is not pending review' });
  }
  if (!['APPROVED', 'REJECTED', 'UPDATE_REQUIRED'].includes(decision)) {
    return res.status(400).json({ message: 'Invalid decision' });
  }

  const review = {
    id: nextReviewId++, assetId: id, decision, comment: comment || '', createdAt: new Date(),
  };
  reviews.push(review);

  if (decision === 'APPROVED') {
    asset.status = 'VALIDATED';
  } else if (decision === 'REJECTED') {
    asset.status = 'REJECTED';
  } else if (decision === 'UPDATE_REQUIRED') {
    asset.status = 'DRAFT';
  }

  res.status(201).json({ asset, review });
});

// Rate an asset (1–5)
app.post('/api/assets/:id/ratings', (req, res) => {
  const id = Number(req.params.id);
  const { score, comment } = req.body;

  const asset = assets.find(a => a.id === id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  if (asset.status !== 'VALIDATED') {
    return res.status(400).json({ message: 'Only VALIDATED assets can be rated' });
  }
  if (typeof score !== 'number' || score < 1 || score > 5) {
    return res.status(400).json({ message: 'Score must be between 1 and 5' });
  }

  const rating = {
    id: nextRatingId++,
    assetId: id,
    score,
    comment: comment || '',
    createdAt: new Date(),
  };
  ratings.push(rating);

  res.status(201).json(rating);
});

// Start server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
