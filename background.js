chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== "szdc-tabule:fullscreen" || !sender.tab) return;

  chrome.windows.get(sender.tab.windowId).then((win) => {
    if (win.state !== "fullscreen") {
      return chrome.windows.update(win.id, { state: "fullscreen" });
    }
  }).catch(() => {}); // window closed in the meantime
});
