export default function PromptBox({ value, onChange, onSend }) {
  return (
    <div className="ppx-prompt">
      <input
        className="ppx-input"
        placeholder="Ask anything or @mention a Space"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(); } }}
      />
      <div className="ppx-input-tools">
        <button title="Settings">⚙️</button>
        <button title="Browse">🌐</button>
        <select className="Browse">
          <option value="gpt4">GPT-4</option>
          <option value="gpt5">GPT-5</option>
          <option value="gemini">Gemini AI</option>
        </select>
        <button title="Attach">📎</button>
        <button title="Voice">🎤</button>
      </div>
      <button className="ppx-send" title="Send" onClick={onSend}><span className="ppx-wave">≋</span></button>
    </div>
  );
}
