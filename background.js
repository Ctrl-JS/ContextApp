chrome.action.onClicked.addListener(function(tab) {
  chrome.windows.create({
    url: chrome.runtime.getURL("context.html"),
    state: "maximized",
    type: "panel"
  });
});