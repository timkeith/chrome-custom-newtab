chrome.tabs.onCreated.addListener(async (tab) => {
  // Check if the tab is a new tab (pendingUrl is usually set before url)
  const target = tab.pendingUrl || tab.url || "";
  if (target !== "chrome://newtab/") return;

  const key = `win_${tab.windowId}`;
  const data = await chrome.storage.session.get(key);

  if (data[key]) {
    chrome.tabs.update(tab.id, { url: data[key] });
  }
});

// Clean up storage when a window is closed
chrome.windows.onRemoved.addListener((windowId) => {
  chrome.storage.session.remove(`win_${windowId}`);
});
