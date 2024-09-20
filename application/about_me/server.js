const express = require('express');
const path = require('path');

const app = express();
const port = 80; // HTTP port

// Serve static files
app.use(express.static(path.join(__dirname)));

// Default route to serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on http://0.0.0.0:${port}`);
});

