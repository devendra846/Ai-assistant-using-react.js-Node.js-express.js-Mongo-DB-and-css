import { useState } from 'react';
import { useChat } from '../context/ChatContext';

export default function ChatSidebar() {
  const { chats, activeId, setActiveId, createChat, deleteChat, renameChat } = useChat();
  const [editingId, setEditingId] = useState(null);
  const [titleDraft, setTitleDraft] = useState('');

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <button className="btn primary full" onClick={() => createChat('New Conversation')}>+ New Chat</button>
      </div>
      <div className="chat-list">
        {chats.map(c => (
          <div
            key={c.id}
            className={`chat-item ${activeId === c.id ? 'active' : ''}`}
            onClick={() => setActiveId(c.id)}
          >
            {editingId === c.id ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  renameChat(c.id, titleDraft.trim() || c.title);
                  setEditingId(null);
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <input value={titleDraft} onChange={e => setTitleDraft(e.target.value)} autoFocus />
              </form>
            ) : (
              <>
                <div className="chat-title" title={c.title}>{c.title}</div>
                <div className="chat-actions" onClick={(e) => e.stopPropagation()}>
                  <button className="icon-btn" title="Rename" onClick={() => { setEditingId(c.id); setTitleDraft(c.title); }}>✏️</button>
                  <button className="icon-btn" title="Delete" onClick={() => deleteChat(c.id)}>🗑️</button>
                </div>
              </>
            )}
          </div>
        ))}
        {chats.length === 0 && <div className="empty">No chats yet. Create one!</div>}
      </div>
    </aside>
  );
}
