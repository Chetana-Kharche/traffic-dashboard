const mongoose = require("mongoose");

const TrafficSchema = new mongoose.Schema({
  date: String,
  vehicle_count: Number,
  heavy_vehicles: Number,
  avg_speed: Number
});

module.exports = mongoose.model("Traffic", TrafficSchema);
