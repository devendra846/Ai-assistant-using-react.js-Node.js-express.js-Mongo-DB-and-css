import { createContext, useContext, useMemo, useState } from "react";

const ChatContext = createContext();

const initialChats = [
  {
    id: "chat_1",
    title: "MERN Stack Setup",
    updatedAt: new Date().toISOString(),
    messages: [
      { id: "m1", type: "user", content: "How do I set up a MERN stack project?", ts: Date.now() - 3600000 },
      { id: "m2", type: "assistant", content: "Start with MongoDB (Atlas/local), Express+Node backend, React frontend. Want exact steps?", ts: Date.now() - 3500000 }
    ]
  },
  {
    id: "chat_2",
    title: "MongoDB Schema Design",
    updatedAt: new Date().toISOString(),
    messages: [
      { id: "m3", type: "user", content: "Best schema for chat app?", ts: Date.now() - 7200000 },
      { id: "m4", type: "assistant", content: "Users, Conversations, Messages. Index conversationId+createdAt. Embed lastMessage.", ts: Date.now() - 7100000 }
    ]
  }
];

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(initialChats[0].id);
  const [settings, setSettings] = useState({
    theme: "dark",
    model: "gpt-4",
    responseLength: "medium"
  });

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeId) || null,
    [chats, activeId]
  );

  const createChat = (title = "New Conversation") => {
    const id = `chat_${Date.now()}`;
    const newChat = { id, title, updatedAt: new Date().toISOString(), messages: [] };
    setChats([newChat, ...chats]);
    setActiveId(id);
  };

  const deleteChat = (id) => {
    const filtered = chats.filter((c) => c.id !== id);
    setChats(filtered);
    if (activeId === id && filtered.length) {
      setActiveId(filtered[0].id);
    }
  };

  const renameChat = (id, title) =>
    setChats(chats.map((c) => (c.id === id ? { ...c, title } : c)));

  const addMessage = (chatId, msg) => {
    setChats(
      chats.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          messages: [...c.messages, msg],
          updatedAt: new Date().toISOString()
        };
      })
    );
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeId,
        setActiveId,
        activeChat,
        createChat,
        deleteChat,
        renameChat,
        addMessage,
        settings,
        setSettings
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);
