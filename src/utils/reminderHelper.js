// Helper to save/load reminders
const STORAGE_KEY = "expertease_reminders_v1";

export const saveReminders = (arr) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  } catch (e) {
    console.error("Failed to save reminders", e);
  }
};

export const loadReminders = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error("Failed to load reminders", e);
    return null;
  }
};

// Best-effort browser notification scheduling: shows a notification now (can't schedule when tab closed)
export const scheduleNotification = (medicineName, timeStr) => {
  // Request permission if needed
  if (!("Notification" in window)) return;
  if (Notification.permission === "default") {
    Notification.requestPermission();
  }

  // We'll show a friendly immediate notification saying it's scheduled (real scheduling needs service worker)
  if (Notification.permission === "granted") {
    new Notification("Reminder scheduled", {
      body: `${medicineName} - at ${timeStr}. (App must be open to receive notifications on time.)`,
    });
  }
};
