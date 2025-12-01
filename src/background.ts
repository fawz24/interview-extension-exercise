chrome.action.onClicked.addListener(() => {
  void chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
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
