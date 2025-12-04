const mongoose = require("mongoose");

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});

faqSchema.index({ question: "text", answer: "text" });

module.exports = mongoose.model("Faq", faqSchema);
