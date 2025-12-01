import { HashRouter } from 'react-router-dom';
import { Layout } from './components';

export const SidePanelApp = () => {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
};
