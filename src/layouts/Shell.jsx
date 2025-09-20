import { useUI } from "../context/UIContext";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Shell({ children }) {
  const { sidebarOpen } = useUI();
  return (
    <div className={`site-shell ${sidebarOpen ? "with-sidebar" : "sidebar-collapsed"}`}>
      <Sidebar />
      <div className="site-main">
        <Topbar />
        <div className="site-content">{children}</div>
      </div>
    </div>
  );
}
