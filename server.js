const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Store reviews in memory (in production, use a database)
let reviews = [];

// Load reviews from file if it exists
const reviewsFile = path.join(__dirname, 'reviews.json');
if (fs.existsSync(reviewsFile)) {
  try {
    const data = fs.readFileSync(reviewsFile, 'utf8');
    reviews = JSON.parse(data);
  } catch (err) {
    console.error('Error loading reviews:', err);
  }
}

// Save reviews to file
function saveReviews() {
  try {
    fs.writeFileSync(reviewsFile, JSON.stringify(reviews, null, 2));
  } catch (err) {
    console.error('Error saving reviews:', err);
  }
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get all reviews
app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

// Add a new review
app.post('/api/reviews', (req, res) => {
  const { name, review } = req.body;
  
  if (!name || !review) {
    return res.status(400).json({ error: 'Name and review are required' });
  }
  
  const newReview = {
    id: Date.now().toString(),
    name: name.trim(),
    review: review.trim(),
    date: new Date().toISOString()
  };
  
  reviews.unshift(newReview); // Add to beginning
  saveReviews();
  
  res.json(newReview);
});

app.listen(PORT, () => {
  console.log(`Creative EQ Club server is running on http://localhost:${PORT}`);
});


