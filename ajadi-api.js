const express = require('express');
const app = express();
const port = 3000;

// Ensure all responses default to JSON
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: "API is running" });
});

app.get('/health', (req, res) => {
  res.status(200).json({ message: "healthy" });
});

app.get('/me', (req, res) => {
  res.status(200).json({
    name: "Jamiu Ajadi", 
    email: "cloud4ajadi@gmail.com",     
    github: "https://github.com/cloud4ajadi" 
  });
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});