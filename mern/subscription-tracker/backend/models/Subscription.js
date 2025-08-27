// models/Subscription.js
const mongoose = require("mongoose");

const SubscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  amount: Number,
  frequency: String, // "monthly" or "yearly"
  nextBillingDate: Date,
  category: String, // "Work", "Entertainment", etc.
});

module.exports = mongoose.model("Subscription", SubscriptionSchema);
