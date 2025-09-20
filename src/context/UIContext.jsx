import { createContext, useContext, useEffect, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const showToast = (msg, type = "info", ms = 2200) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), ms);
  };

  return (
    <UIContext.Provider value={{ sidebarOpen, setSidebarOpen, theme, setTheme, toast, showToast }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
