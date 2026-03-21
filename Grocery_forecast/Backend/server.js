const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());

const uri = "mongodb+srv://jaybhamra507_db_user:GroceryStock123@cluster0.lt2o3si.mongodb.net/";

const client = new MongoClient(uri);

let collection;

async function connectDB() {
  await client.connect();

  const db = client.db("StockWise_db");
  collection = db.collection("Sales_Inventory");

  console.log("✅ Connected to MongoDB");
}

connectDB();


// ✅ SINGLE /data route
app.get("/data", async (req, res) => {
  try {
    const data = await collection.find({}).limit(200).toArray();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
});

app.listen(5000, () =>
  console.log("🚀 Backend running → http://localhost:5000/data")
);
