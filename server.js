const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json()); // for parsing JSON request bodies

const entriesRouter = require("./routes/entries");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/entries", entriesRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const entriesRouter = require("./routes/entries");
// const app = express();
// app.use(cors());
// app.use(express.json());

// // MongoDB connection
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("MongoDB connection error:", err));

// // Journal Schema
// const EntrySchema = new mongoose.Schema({
//   content: String,
//   date: { type: Date, default: Date.now },
// });
// const Entry = mongoose.model("Entry", EntrySchema);
// app.use("/api/entries", entriesRouter);
// // Routes
// app.post("/entry", async (req, res) => {
//   const newEntry = new Entry({ content: req.body.content });
//   await newEntry.save();
//   res.json({ message: "Entry saved!" });
// });

// app.get("/entries", async (req, res) => {
//   const entries = await Entry.find().sort({ date: -1 });
//   res.json(entries);
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on ${PORT}`));
