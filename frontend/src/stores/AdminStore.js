// frontend/src/stores/AdminStore.js
import { makeAutoObservable } from "mobx";
import axios from "axios";

class AdminStore {
  faqs = [];
  docs = [];
  loadingFaqs = false;
  loadingDocs = false;

  constructor() {
    makeAutoObservable(this);
    this.fetchFaqs();
    this.fetchDocs();
  }

  async fetchFaqs() {
    this.loadingFaqs = true;
    try {
      const res = await axios.get("http://localhost:5000/api/admin/faqs");
      this.faqs = res.data;
    } catch (err) {
      console.error("❌ Error loading FAQs", err);
      alert("Failed to load FAQs. Check console for details.");
    } finally {
      this.loadingFaqs = false;
    }
  }

  async fetchDocs() {
    this.loadingDocs = true;
    try {
      const res = await axios.get("http://localhost:5000/api/admin/docs");
      this.docs = res.data;
    } catch (err) {
      console.error("❌ Error loading Docs", err);
      alert("Failed to load documents. Check console for details.");
    } finally {
      this.loadingDocs = false;
    }
  }

  async addFaq(question, answer, tagsString) {
    try {
      const tags = tagsString
        ? tagsString.split(",").map((t) => t.trim())
        : [];

      const res = await axios.post("http://localhost:5000/api/admin/faqs", {
        question,
        answer,
        tags,
      });

      // Add the new FAQ to the top of the list
      this.faqs.unshift(res.data);
    } catch (err) {
      console.error("❌ Error adding FAQ:", err.response?.data || err.message);
      alert("Failed to add FAQ. Check console for details.");
    }
  }

  async addDoc(title, content) {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/docs", {
        title,
        content,
      });
      this.docs.unshift(res.data);
    } catch (err) {
      console.error("❌ Error adding doc:", err.response?.data || err.message);
      alert("Failed to add Document. Check console for details.");
    }
  }
}

export const adminStore = new AdminStore();
