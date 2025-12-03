chrome.action.onClicked.addListener(() => {
  void chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
});

function getRoutePath(browserPath: string) {
  if (browserPath.startsWith('/users')) {
    return browserPath.replace('/users/', '/buyers/');
  }
  return browserPath;
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  chrome.tabs.sendMessage(tabId, {
    type: 'urlChanged',
    url: tab.url,
  });
  const url = new URL(tab.url!);
  if (url.pathname.length > 1) {
    chrome.sidePanel.setOptions({
      tabId: tabId,
      path: `side_panel/default_path.html#${getRoutePath(url.pathname)}`,
    });
  }
});

// Message listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const data = message;

  console.log('Message received:', data);

  if (!data) {
    return;
  }

  switch (data.type) {
    // Navigate message
    case 'navigate':
      void chrome.sidePanel.setOptions({
        path: 'side_panel/default_path.html#',
      });
      break;
  }
});
