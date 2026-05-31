const mongoose = require("mongoose");

const uri =
  "mongodb+srv://iloveuxnxx_db_user:12345@cluster0.t8ipbqo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ DB error:", err));

module.exports = mongoose;
