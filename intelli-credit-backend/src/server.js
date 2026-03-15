require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const caseRoutes = require('./routes/caseRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', caseRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Intelli-Credit Backend is running' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
