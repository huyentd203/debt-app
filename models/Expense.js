const mongoose = require("../db");

const expenseSchema = new mongoose.Schema({
  payer: String,
  amount: Number,
  participants: [String],
  note: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Expense", expenseSchema);
