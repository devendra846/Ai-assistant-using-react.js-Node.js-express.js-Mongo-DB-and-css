import {useUI} from "../context/UIContext";
import {useChat} from "../context/ChatContext";
import {useState} from "react";
import {SettingsModal} from "../component/settingsModal";

export default function Topbar() {
  const { sidebarOpen, setSidebarOpen, theme, setTheme } = useUI();
  const [open, setOpen] = useState(false);
  const { settings } = useChat();

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header className="topbar">
      <button className="icon" onClick={() => setSidebarOpen(!sidebarOpen)} title="Toggle sidebar">☰</button>
      <div className="grow" />
      <button className="btn ghost" onClick={toggleTheme} title="Toggle theme">{theme === "dark" ? "☀️" : "🌙"}</button>
      <button className="btn" onClick={() => setOpen(true)}>Settings</button>
      <SettingsModal open={open} onClose={() => setOpen(false)} defaultModel={settings.model} />
    </header>
  );
}
