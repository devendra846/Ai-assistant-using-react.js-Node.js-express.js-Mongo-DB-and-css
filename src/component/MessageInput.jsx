import { useState } from "react";
export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");
  const send = () => { const t = text.trim(); if (!t) return; onSend(t); setText(""); };
  return (
    <div className="input-bar">
      <textarea
        placeholder="Ask me anything about MERN, React, Node, Express, MongoDB…"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
      />
      <button className="btn primary" onClick={send} disabled={!text.trim()}>Send ➤</button>
    </div>
  );
}
