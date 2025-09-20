import { useChat } from "./context/ChatContext";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";


export default function ChatWindow() {
  const { activeChat, addMessage } = useChat();
  if (!activeChat) return <section className="chat-panel"><div className="empty big">Select or create a chat</div></section>;

  const handleSend = (content) => {
    const now = Date.now();
    addMessage(activeChat.id, { id: `u_${now}`, type: "user", content, ts: now });
    const reply = mockAssistant(content);
    addMessage(activeChat.id, { id: `a_${now}`, type: "assistant", content: reply, ts: now + 1 });
  };

  return (
    <section className="chat-panel">
      <div className="chat-head">
        <h2>{activeChat.title}</h2>
      </div>
      <MessageList messages={activeChat.messages} />
      <MessageInput onSend={handleSend} />
    </section>
  );
}

function mockAssistant(q) {
  if (/schema|mongo/i.test(q)) return "Use Users, Conversations, Messages. Index {conversationId:1, createdAt:-1}. Embed lastMessage.";
  if (/setup|mern|start/i.test(q)) return "Backend: Express+Mongoose; Frontend: Vite React; connect via CORS. Need exact commands?";
  return "Acknowledged. Provide more details so I can propose precise MERN steps.";
}
