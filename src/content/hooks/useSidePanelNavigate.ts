import { useCallback } from 'react';

export const useSidePanelNavigate = () => {
  return useCallback((path: string) => {
    void chrome.runtime.sendMessage({
      type: 'navigate',
      path,
    });
  }, []);
};
