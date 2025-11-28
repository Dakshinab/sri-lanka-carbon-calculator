const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Sri Lanka Carbon Calculator API' });
});

// Calculate carbon footprint (placeholder)
app.post('/api/calculate', (req, res) => {
  const itinerary = req.body;
  
  // Placeholder calculation - will be implemented later
  const carbonFootprint = {
    total: 0,
    breakdown: {
      transport: 0,
      accommodation: 0,
      meals: 0
    }
  };

  res.json({
    success: true,
    data: carbonFootprint,
    itinerary: itinerary
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});