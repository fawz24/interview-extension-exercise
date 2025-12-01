import ReactDOM from 'react-dom/client';
import { SidePanelApp } from './SidePanelApp';
import './globals.css';

function initializeApp() {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<SidePanelApp />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
