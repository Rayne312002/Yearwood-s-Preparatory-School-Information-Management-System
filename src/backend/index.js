require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('../routes/server');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/', apiRoutes); // your existing router already has full /api/... paths

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});