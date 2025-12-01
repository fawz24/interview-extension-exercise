import { useEffect, useState } from 'react';

export default function ContentApp() {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    chrome.runtime.onMessage.addListener((message) => {
      if (message.type === 'urlChanged') {
        setUrl(message.url);
      }
    });
  }, []);

  return null;
}
