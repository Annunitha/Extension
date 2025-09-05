document.addEventListener("DOMContentLoaded", () => {
  console.log("[Popup] Loaded");

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) {
      document.getElementById("safetyStatus").textContent = "No active tab.";
      return;
    }

    chrome.tabs.sendMessage(
      tabs[0].id,
      { action: "getSafetyStatus" },
      (response) => {
        if (chrome.runtime.lastError || !response) {
          console.warn("[Popup] Message failed:", chrome.runtime.lastError);
          document.getElementById("safetyStatus").textContent =
            "Unable to get status.";
        } else {
          console.log("[Popup] Received response:", response);
          document.getElementById("safetyStatus").textContent = response.safety;
        }
      }
    );
  });
});