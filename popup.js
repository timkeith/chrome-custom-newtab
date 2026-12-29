git init
git add .
git commit -m "Initial commit: per-window new tab Chrome extension"
git branch -M main
git remote add origin git@github.com:/timkeith/chrome-custom-newtab.git
git push -u origin main

github repo create timkeith/chrome-custom-newtab --public --source=. --remote=origin --push

const urlInput = document.getElementById("url");
const status = document.getElementById("status");

async function getCurrentWindowKey() {
  const win = await chrome.windows.getCurrent();
  return `win_${win.id}`;
}

async function init() {
  const key = await getCurrentWindowKey();
  const data = await chrome.storage.session.get(key);

  if (data[key]) {
    // Window already has a saved URL
    urlInput.value = data[key];
  } else {
    // Default to the current active tab's URL
    const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (activeTab?.url && /^https?:\/\//i.test(activeTab.url)) {
      urlInput.value = activeTab.url;
    }
  }
}

init();

// Save URL
document.getElementById("save").addEventListener("click", async () => {
  let url = urlInput.value.trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;

  const key = await getCurrentWindowKey();
  await chrome.storage.session.set({ [key]: url });
  status.textContent = "Saved for this window.";
});

// Clear URL (revert window to global default)
document.getElementById("clear").addEventListener("click", async () => {
  const key = await getCurrentWindowKey();
  await chrome.storage.session.remove(key);
  urlInput.value = "";
  status.textContent = "Reverted to default.";
});
