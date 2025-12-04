import React from "react";
import { observer } from "mobx-react-lite";
import { chatStore } from "../stores/ChatStore";

const FaqList = observer(() => {
  return (
    <div className="faq-list">
      {chatStore.faqs.map((faq) => (
        <div key={faq._id} className="faq-item">
          <div className="faq-question">{faq.question}</div>
          <div className="faq-answer">{faq.answer}</div>
        </div>
      ))}
    </div>
  );
});

export default FaqList;
