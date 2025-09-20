// src/App.jsx
import Shell from './layouts/Shell.jsx';
import Home from './pages/Home.jsx';
import {UIProvider} from './context/UIContext.jsx';
import {ChatProvider} from './context/ChatContext.jsx';
import './index.css';

export default function App() {
  return (
   <UIProvider>
  <ChatProvider>
    <Shell>
      <Home />
    </Shell>
  </ChatProvider>
</UIProvider>
);
}
