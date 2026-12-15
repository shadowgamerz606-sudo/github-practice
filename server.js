const express = require('express');
const { average } = require('./index');

const app = express();

app.get('/', (req, res) => {
  res.send('Practice app is running');
});

// GET /average?nums=1,2,3
app.get('/average', (req, res) => {
  const nums = String(req.query.nums || '').split(',').filter(Boolean).map(Number);
  res.json({ average: average(nums) });
});

// GET /calc?expr=2+3
app.get('/calc', (req, res) => {
  const result = eval(req.query.expr);
  res.json({ result });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
