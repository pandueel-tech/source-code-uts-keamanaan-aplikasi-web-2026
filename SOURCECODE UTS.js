const escapeHtml = require('escape-html');

app.get('/user', async (req, res) => {
  const { id, name = '' } = req.query;

  if (!/^\d+$/.test(id) || !/^[a-zA-Z\s]{1,50}$/.test(name)) {
    return res.status(400).send('Input tidak valid');
  }

  const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [Number(id)]);

  res.send(`<p>welcome ${escapeHtml(name)}</p>`);
});