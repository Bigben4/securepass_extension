
let vault = {};
// Load from storage at start
chrome.storage.local.get('vault', res => vault = res.vault || {});

chrome.runtime.onMessage.addListener((msg, _, send) => {
  if (msg.action === 'save') {
    vault[msg.data.site] = {
      username: msg.data.username,
      password: msg.data.password
    };
    chrome.storage.local.set({ vault });
  }
  if (msg.action === 'get') {
    send(vault[msg.site] || null);
  }
});
