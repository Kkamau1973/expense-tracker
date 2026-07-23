import Expense from "../models/Expense.js";

// @desc Get all expenses for logged-in user (supports category & date filters)
// @route GET /api/expenses
export const getExpenses = async (req, res) => {
  try {
    const { category, from, to } = req.query;
    const filter = { user: req.user._id };

    if (category) filter.category = category;
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create expense
// @route POST /api/expenses
export const createExpense = async (req, res) => {
  try {
    const { description, amount, category, date, notes } = req.body;

    if (!description || amount === undefined) {
      return res.status(400).json({ message: "Description and amount are required" });
    }

    const expense = await Expense.create({
      user: req.user._id,
      description,
      amount,
      category,
      date,
      notes,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update expense
// @route PUT /api/expenses/:id
export const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) return res.status(404).json({ message: "Expense not found" });
    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this expense" });
    }

    Object.assign(expense, req.body);
    const updated = await expense.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete expense
// @route DELETE /api/expenses/:id
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) return res.status(404).json({ message: "Expense not found" });
    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this expense" });
    }

    await expense.deleteOne();
    res.json({ message: "Expense removed", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get summary: total spend + breakdown by category
// @route GET /api/expenses/summary
export const getSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id });

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    const byCategory = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

    const now = new Date();
    const thisMonth = expenses
      .filter(
        (e) =>
          new Date(e.date).getMonth() === now.getMonth() &&
          new Date(e.date).getFullYear() === now.getFullYear()
      )
      .reduce((sum, e) => sum + e.amount, 0);

    res.json({ total, thisMonth, byCategory, count: expenses.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
