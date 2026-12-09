const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const employeeRoutes = require('./routes/employeeRoutes');
// const authRoutes = require('./routes/authRoutes'); // Uncomment when you add Signup/Login

// 1. Load environment variables from .env
dotenv.config();

// 2. Connect to MongoDB
connectDB();

const app = express();

// 3. Global Middleware
app.use(cors({
  origin: "https://emp-crud-app.vercel.app/",
  credentials: true
})); // Allows frontend (Vite) to communicate with backend
app.use(express.json()); // Parses incoming JSON payloads

// 4. API Routes
app.use('/api/employees', employeeRoutes);
// app.use('/api/auth', authRoutes); // Uncomment when you add Signup/Login

// Base health-check route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
