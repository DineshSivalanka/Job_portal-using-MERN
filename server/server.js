const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Allow frontend to talk to backend
app.use(cors());

// Allow JSON data
app.use(express.json());

const startServer = async () => {
  try {
    // console.log('MONGO_URI:', process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log('✅ MongoDB connected!');
    // console.log('Mongoose readyState on server start:', mongoose.connection.readyState);

    // This is your main route - tests if server works
    app.get('/', (req, res) => {
      res.send('✅ Server is working!');
    });

    // Routes
    const authRoutes = require("./routes/authRoutes");
    const jobRoutes = require("./routes/jobRoutes");
    const applicationRoutes = require("./routes/applicationRoutes");
    const companyRoutes = require("./routes/companyRoutes");
    const savedJobRoutes = require("./routes/savedJobRoutes");

    app.use("/api/auth", authRoutes);
    app.use("/api/jobs", jobRoutes);
    app.use("/api/applications", applicationRoutes);
    app.use("/api/companies", companyRoutes);
    app.use("/api/saved-jobs", savedJobRoutes);



    
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log('❌ MongoDB error:', err.message);
    console.log('⚠️  Check MongoDB connection and URI');
  }
};

startServer();