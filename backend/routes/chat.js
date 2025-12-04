// backend/routes/chat.js
const express = require("express");
const router = express.Router();

const Faq = require("../models/Faq");
const Document = require("../models/Document");
const Message = require("../models/Message");

// Simple helper: format FAQs into a readable text
function formatFaqs(faqs) {
  if (!faqs.length) return "No FAQs found.";
  return faqs
    .map(
      (f, idx) =>
        `${idx + 1}. Q: ${f.question}\n   A: ${f.answer}`
    )
    .join("\n\n");
}

router.post("/", async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !sessionId) {
      return res
        .status(400)
        .json({ error: "message and sessionId required" });
    }

    const userText = message.trim();
    console.log("💬 Incoming user message:", userText);

    // 1️⃣ Fetch some FAQs and docs relevant to the message (very simple search)
    let faqs = [];
    try {
      faqs = await Faq.find({ $text: { $search: userText } }).limit(3);
    } catch {
      // if no text index exists, just fetch a few
      faqs = await Faq.find().limit(3);
    }

    const docs = await Document.find().limit(3);

    let reply = "";

    // 2️⃣ Special case: user says "show faqs" -> list all FAQs
    const lower = userText.toLowerCase();
    if (
      lower === "show faqs" ||
      lower === "show all faqs" ||
      lower.includes("list faqs")
    ) {
      const allFaqs = await Faq.find().sort({ createdAt: -1 }).limit(20);
      if (!allFaqs.length) {
        reply =
          "I don't have any FAQs stored yet. Please ask the admin to add some FAQs in the Admin Panel.";
      } else {
        reply =
          "Here are some of our FAQs:\n\n" + formatFaqs(allFaqs);
      }
    } else if (faqs.length) {
      // 3️⃣ If we found matching FAQs, answer from them
      reply =
        "Here is what I found in our FAQs related to your question:\n\n" +
        formatFaqs(faqs) +
        "\n\nIf this doesn't fully answer your question, please ask in more detail.";
    } else if (docs.length) {
      // 4️⃣ No FAQ match, but we have documents
      const firstDoc = docs[0];
      reply =
        "I couldn't find a direct FAQ match, but here is something from our internal document:\n\n" +
        `${firstDoc.title}:\n` +
        firstDoc.content.slice(0, 400) +
        (firstDoc.content.length > 400 ? "..." : "") +
        "\n\nIf this doesn't help, please contact human support.";
    } else {
      // 5️⃣ Nothing in DB at all
      reply =
        "I couldn't find any relevant information in our FAQs or documents for that question.\n" +
        "Please contact human support for more details.";
    }

    // 6️⃣ Save chat history
    await Message.insertMany([
      { role: "user", content: userText, sessionId },
      { role: "assistant", content: reply, sessionId },
    ]);

    // 7️⃣ Send reply back to frontend
    res.json({ reply });
  } catch (err) {
    console.error("❌ Error in /api/chat:", err);
    // IMPORTANT: still return a friendly message so frontend does not show "can't connect"
    return res.json({
      reply:
        "Sorry, something went wrong on the server while trying to answer your question.",
    });
  }
});

module.exports = router;
