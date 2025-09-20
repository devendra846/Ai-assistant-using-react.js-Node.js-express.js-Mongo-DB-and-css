import { useEffect } from "react";
import { useChat } from "../context/ChatContext";

export const SettingsModal = ({ open, onClose, defaultModel }) => {
  const { settings, setSettings } = useChat();

  // If defaultModel is provided, update settings once when modal opens
  useEffect(() => {
    if (open && defaultModel) {
      setSettings((s) => ({ ...s, model: defaultModel }));
    }
  }, [open, defaultModel, setSettings]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Settings</h3>

        <label>
          Model
          <select
            value={settings.model}
            onChange={(e) =>
              setSettings((s) => ({ ...s, model: e.target.value }))
            }
          >
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-3.5">GPT-3.5</option>
          </select>
        </label>

        <label>
          Response length
          <select
            value={settings.responseLength}
            onChange={(e) =>
              setSettings((s) => ({ ...s, responseLength: e.target.value }))
            }
          >
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="long">Long</option>
          </select>
        </label>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
