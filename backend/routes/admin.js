// backend/routes/admin.js
const express = require("express");
const router = express.Router();

const Faq = require("../models/Faq");
const Document = require("../models/Document");

// ✅ Create FAQ
router.post("/faqs", async (req, res) => {
  try {
    console.log("📥 Incoming FAQ body:", req.body);

    const { question, answer, tags } = req.body;
    if (!question || !answer) {
      console.log("❌ Missing question or answer");
      return res.status(400).json({ error: "question and answer required" });
    }

    const faq = await Faq.create({ question, answer, tags });
    console.log("✅ FAQ saved:", faq);
    res.json(faq);
  } catch (err) {
    console.error("❌ Error saving FAQ:", err);
    res.status(500).json({ error: "Failed to save FAQ" });
  }
});

// ✅ Get all FAQs
router.get("/faqs", async (req, res) => {
  try {
    const faqs = await Faq.find().sort({ createdAt: -1 });
    console.log("📤 Returning FAQs count:", faqs.length);
    res.json(faqs);
  } catch (err) {
    console.error("❌ Error fetching FAQs:", err);
    res.status(500).json({ error: "Failed to load FAQs" });
  }
});

// ✅ Create document
router.post("/docs", async (req, res) => {
  try {
    const { title, content, metadata } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "title and content required" });
    }

    const doc = await Document.create({ title, content, metadata });
    console.log("✅ Doc saved:", doc._id);
    res.json(doc);
  } catch (err) {
    console.error("❌ Error saving document:", err);
    res.status(500).json({ error: "Failed to save document" });
  }
});

// ✅ Get all documents
router.get("/docs", async (req, res) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });
    console.log("📤 Returning docs count:", docs.length);
    res.json(docs);
  } catch (err) {
    console.error("❌ Error fetching docs:", err);
    res.status(500).json({ error: "Failed to load documents" });
  }
});

module.exports = router;
