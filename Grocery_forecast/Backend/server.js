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
  const db = client.db("stockwise_db");
  collection = db.collection("sales_inventory");
  console.log("✅ Connected to MongoDB");
}

connectDB();

app.get("/data", async (req, res) => {
  const data = await collection.find().limit(10).toArray();
  res.json(data);
});

app.listen(5000, () =>
  console.log("🚀 Backend running → http://localhost:5000")
);
