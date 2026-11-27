// Ask the background worker to put this window into fullscreen.
// Pages can't do this themselves without a click; extensions can.
// Waits until the tab is visible, so a board opened in a background tab
// doesn't fullscreen the window you're working in.
(() => {
  let sent = false;

  const request = () => {
    if (sent || document.visibilityState !== "visible") return;
    sent = true;
    chrome.runtime.sendMessage({ type: "szdc-tabule:fullscreen" }).catch(() => {});
  };

  request();
  document.addEventListener("visibilitychange", request);
})();
