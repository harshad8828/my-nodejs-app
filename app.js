const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('🚀 Who is the winner of Bigg Boss 19!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
