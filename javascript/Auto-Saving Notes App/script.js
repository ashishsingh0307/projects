// Grab references to the DOM elements
const textarea = document.getElementById("notes");     // The main notes input field
const status = document.getElementById("status");      // Element to show status updates

let timeoutId = null;                                  // To hold the debounce timer ID
let lastSavedContent = "";                             // Tracks last successfully saved content
let hasUnsavedChanges = false;                         // Flag to show if unsaved changes exist

// 1. Simulate async save to server (mock backend)
async function saveToServer(content) {
  try {
    // Simulate random failure (for retry testing)
    if (Math.random() < 0.2) throw new Error("Network error");

    // Simulate 1-second network latency
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return true; // Save successful
  } catch (error) {
    return false; // Save failed
  }
}

// 2. Save content to localStorage (for offline recovery)
function saveToLocal(content) {
  localStorage.setItem("autoNotes", content);
}

// 3. Load content from localStorage when page loads
function loadFromLocal() {
  const saved = localStorage.getItem("autoNotes");
  if (saved) {
    textarea.value = saved;
    lastSavedContent = saved;
  }
}

// 4. Update status text and color
function updateStatus(message, isError = false) {
  status.textContent = message;
  status.style.color = isError ? "red" : "green";
}

// 5. Visual indicator for unsaved changes
function markUnsavedChanges(flag) {
  hasUnsavedChanges = flag;
  textarea.style.border = flag ? "2px solid red" : "1px solid #ccc";
}

// 6. Handle input changes with debounce
function handleInputChange() {
  clearTimeout(timeoutId); // Reset debounce timer if typing continues

  // Mark as unsaved immediately
  markUnsavedChanges(true);
  updateStatus("Changes not saved...", true);

  // Start new debounce timer
  timeoutId = setTimeout(async () => {
    const currentContent = textarea.value;

    if (currentContent !== lastSavedContent) {
      updateStatus("Saving...");
      
      // Save to local storage as backup
      saveToLocal(currentContent);

      // Store cursor position to restore focus after re-enable
      const cursorPos = textarea.selectionStart;

      // Instead of disabling, we'll just show visual feedback (you can remove the line below if you want)
      textarea.style.opacity = 0.6;

      const success = await saveToServer(currentContent);

      // Restore full opacity (feedback done)
      textarea.style.opacity = 1;

      if (success) {
        lastSavedContent = currentContent;
        markUnsavedChanges(false);
        updateStatus("Saved at " + new Date().toLocaleTimeString());
      } else {
        updateStatus("Save failed. Retrying in 3s...", true);

        // Retry after 3 seconds
        setTimeout(handleInputChange, 3000);
      }

      // Restore focus and cursor
      textarea.focus();
      textarea.setSelectionRange(cursorPos, cursorPos);
    }
  }, 2000); // Wait 2s after last input
}

// Initial setup
window.addEventListener("DOMContentLoaded", () => {
  loadFromLocal();                     // Load any unsaved notes
  textarea.addEventListener("input", handleInputChange); // Start auto-saving on input
});
