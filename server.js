const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const csv = require("csvtojson");
const Traffic = require("./model");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/trafficDB")
.then(() => console.log("MongoDB Connected"));

app.get("/import", async (req, res) => {
  const data = await csv().fromFile("../dataset/traffic.csv");
  await Traffic.insertMany(data);
  res.send("Traffic Data Imported");
});

app.get("/traffic", async (req, res) => {
  const data = await Traffic.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
