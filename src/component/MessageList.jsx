function Msg({ m }) {
  return (
    <div className={`msg ${m.type}`}>
      <div className="bubble">{m.content}</div>
      <div className="meta">{new Date(m.ts || Date.now()).toLocaleTimeString()}</div>
    </div>
  );
}
export default function MessageList({ messages }) {
  return (
    <div className="messages">
      {messages.length === 0 ? <div className="empty big">Start the conversation…</div> : messages.map(m => <Msg key={m.id} m={m} />)}
    </div>
  );
}
