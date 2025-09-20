import { useUI } from "../context/UIContext";
import { useChat } from "../context/ChatContext";

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUI();
  const { chats, activeId, setActiveId, createChat, deleteChat, renameChat } = useChat();

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
      <div className="brand-row">
        <button className="brand" onClick={() => setSidebarOpen(!sidebarOpen)} title="Toggle sidebar">✳️</button>
      </div>

      <div className="section-label">Home</div>
      <button className="nav-item active">🏠 Home</button>

      <div className="section-label">Library</div>
      <div className="library">
        {chats.map(c => (
          <div key={c.id} className={`lib-item ${activeId === c.id ? "active" : ""}`}>
            <button className="lib-title" onClick={() => setActiveId(c.id)} title={c.title}>{c.title}</button>
            <div className="lib-actions">
              <button onClick={() => {
                const t = prompt("Rename chat", c.title);
                if (t !== null) renameChat(c.id, t.trim() || c.title);
              }} title="Rename">✏️</button>
              <button onClick={() => deleteChat(c.id)} title="Delete">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <button className="btn primary full" onClick={() => createChat("New Conversation")}>＋ New Chat</button>
      </div>
    </aside>
  );
}
