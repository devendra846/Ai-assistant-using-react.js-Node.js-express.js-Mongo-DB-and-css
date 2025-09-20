import { useState } from "react";
import PromptBox from "../component/PromptBox";
import { useChat } from "../context/ChatContext";

export default function Home() {
  const [q, setQ] = useState("");
  const { activeId, addMessage } = useChat();

  const handleSend = () => {
    const content = q.trim();
    if (!content) return;
    const now = Date.now();
    addMessage(activeId, { id: `u_${now}`, type: "user", content, ts: now });
    // mock assistant instant
    const reply = mockAssistant(content);
    addMessage(activeId, { id: `a_${now}`, type: "assistant", content: reply, ts: now + 1 });
    setQ("");
    // Optionally scroll chat into view or switch to chat section if you separate routes
    const el = document.querySelector(".chat-panel");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="landing">
      <div className="ppx-center">
        <div className="ppx-title">
          <span className="ppx-title-main">AI-Rops</span>
        </div>
        <PromptBox value={q} onChange={setQ} onSend={handleSend} />
        <div className="ppx-quick">
          <button title="Search">🔍</button>
          <button title="Refine">↻</button>
          <button title="Ideas">💡</button>
        </div>
      </div>
    </section>
  );
}
function mockAssistant(q) {
  if (/schema|mongo/i.test(q)) return "Use Users, Conversations, Messages. Index {conversationId:1, createdAt:-1}. Embed lastMessage.";
  if (/setup|mern|start/i.test(q)) return "Backend: Express+Mongoose; Frontend: Vite React; connect via CORS. Want exact commands?";
  return "Got it. Share more details so I can suggest precise MERN steps.";
}
