// frontend/src/components/AdminPanel.jsx
import React from "react";
import AdminFaqForm from "./AdminFaqForm.jsx";
import AdminDocForm from "./AdminDocForm.jsx";
import { observer } from "mobx-react-lite";
import { adminStore } from "../stores/AdminStore";

const AdminPanel = observer(() => {
  return (
    <div className="admin-panel">
      <section className="admin-section">
        <h2>Upload FAQ</h2>
        <AdminFaqForm />

        <h3>Existing FAQs</h3>
        {adminStore.loadingFaqs ? (
          <p>Loading FAQs...</p>
        ) : (
          <ul className="list">
            {adminStore.faqs.map((f) => (
              <li key={f._id}>
                <strong>Q:</strong> {f.question}
                <br />
                <strong>A:</strong> {f.answer}
                <br />
                {f.tags?.length ? (
                  <span className="tags">Tags: {f.tags.join(", ")}</span>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-section">
        <h2>Upload Document</h2>
        <AdminDocForm />

        <h3>Existing Documents</h3>
        {adminStore.loadingDocs ? (
          <p>Loading docs...</p>
        ) : (
          <ul className="list">
            {adminStore.docs.map((d) => (
              <li key={d._id}>
                <strong>{d.title}</strong>
                <p className="doc-snippet">
                  {d.content.slice(0, 120)}
                  {d.content.length > 120 && "..."}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
});

export default AdminPanel;
