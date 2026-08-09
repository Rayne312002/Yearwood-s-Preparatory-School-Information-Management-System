require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('../routes/server');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use('/', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
