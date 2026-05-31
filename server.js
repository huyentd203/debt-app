const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const Expense = require("./models/Expense");

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public")); // phục vụ frontend

const PEOPLE = ["Cầm", "Long", "Hoàn", "Huyên","Mạnh"];

// Lấy danh sách chi tiêu
app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find().sort({ createdAt: -1 });
  res.json(expenses);
});

// Thêm chi tiêu
app.post("/expenses", async (req, res) => {
  const { payer, amount, participants, note } = req.body;
  const expense = new Expense({ payer, amount, participants, note });
  await expense.save();
  res.json({ message: "Added!", expense });
});

// Xóa chi tiêu
app.delete("/expenses/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted!" });
});

// Kết toán (giống Tkinter)
app.get("/settle", async (req, res) => {
  const expenses = await Expense.find();
  const debts = { };
  PEOPLE.forEach(p => debts[p] = {});

  for (let e of expenses) {
    let share = e.amount / e.participants.length;
    for (let person of e.participants) {
      if (person !== e.payer) {
        debts[person][e.payer] = (debts[person][e.payer] || 0) + share;
      }
    }
  }

  let simplified = [];
  for (let i = 0; i < PEOPLE.length; i++) {
    for (let j = i + 1; j < PEOPLE.length; j++) {
      let a = PEOPLE[i];
      let b = PEOPLE[j];
      let ab = debts[a][b] || 0;
      let ba = debts[b][a] || 0;
      if (ab > ba) simplified.push(`${a} nợ ${b}: ${(ab - ba).toFixed(0)} VND`);
      else if (ba > ab) simplified.push(`${b} nợ ${a}: ${(ba - ab).toFixed(0)} VND`);
    }
  }

  if (simplified.length === 0) simplified.push("✅ Mọi người đã cân bằng, không ai nợ ai!");
  res.json(simplified);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server chạy http://localhost:${PORT}`));
