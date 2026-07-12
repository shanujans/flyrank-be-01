const express = require('express');
const app = express();
const port = 3000;

// Endpoint 1
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello! This is my first JSON endpoint." });
});

// Endpoint 2
app.get('/api/status', (req, res) => {
  res.json({ status: "success", server_running: true });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});