import { makeAutoObservable } from "mobx";
import axios from "axios";

class ChatStore {
  messages = [];
  loading = false;
  sessionId = Date.now().toString();
  faqs = [];
  showFaqs = false;

  constructor() {
    makeAutoObservable(this);
    this.fetchFaqs();
  }

  addMessage(role, content) {
    this.messages.push({ role, content });
  }

  async fetchFaqs() {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/faqs");
      this.faqs = res.data;
    } catch (err) {
      console.error("Error loading FAQs", err);
    }
  }

  toggleFaqs() {
    this.showFaqs = !this.showFaqs;
  }

  async sendMessage(text) {
    if (!text.trim() || this.loading) return;

    this.addMessage("user", text);
    this.loading = true;
    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: text,
        sessionId: this.sessionId
      });
      this.addMessage("assistant", res.data.reply);
    } catch (err) {
      console.error(err);
      this.addMessage(
        "assistant",
        "Sorry, something went wrong while contacting the AI."
      );
    } finally {
      this.loading = false;
    }
  }
}

export const chatStore = new ChatStore();
