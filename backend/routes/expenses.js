const router = require('express').Router();
const Expense = require('../models/Expense');

// GET all expenses
router.get('/', async (req, res, next) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    res.json(await Expense.find(filter).sort({ date: -1 }));
  } catch (e) { next(e); }
});

// GET category summary
router.get('/summary', async (req, res, next) => {
  try {
    res.json(await Expense.aggregate([
      { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { total: -1 } },
    ]));
  } catch (e) { next(e); }
});

// GET one expense
router.get('/:id', async (req, res, next) => {
  try {
    const exp = await Expense.findById(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Expense not found' });
    res.json(exp);
  } catch (e) { next(e); }
});

// CREATE an expense
router.post('/', async (req, res, next) => {
  try { res.status(201).json(await Expense.create(req.body)); } catch (e) { next(e); }
});

// UPDATE an expense
router.put('/:id', async (req, res, next) => {
  try {
    const exp = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!exp) return res.status(404).json({ message: 'Expense not found' });
    res.json(exp);
  } catch (e) { next(e); }
});

// DELETE an expense
router.delete('/:id', async (req, res, next) => {
  try {
    const exp = await Expense.findByIdAndDelete(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Deleted', id: req.params.id });
  } catch (e) { next(e); }
});

module.exports = router;