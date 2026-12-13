const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const Expense = require('../models/Expense');

const dir = path.join(__dirname, '..', 'backup');
const file = path.join(dir, 'expenses.json');

// WRITE a file asynchronously (async/await) + Mongoose select
router.post('/export', async (req, res, next) => {
  try {
    const expenses = await Expense.find().select('title amount category date note -_id');
    await fs.promises.mkdir(dir, { recursive: true });
    await fs.promises.writeFile(file, JSON.stringify(expenses, null, 2));
    res.json({ message: 'Exported', count: expenses.length });
  } catch (e) { next(e); }
});

// READ a file (callback style)
router.get('/read', (req, res) => {
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) return res.status(404).json({ message: 'No export file found' });
    res.json(JSON.parse(data));
  });
});

// DELETE a file (promise style)
router.delete('/delete', (req, res) => {
  fs.promises.unlink(file)
    .then(() => res.json({ message: 'File deleted' }))
    .catch(() => res.status(404).json({ message: 'No export file found' }));
});

module.exports = router;