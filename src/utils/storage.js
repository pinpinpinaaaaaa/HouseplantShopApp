// localStorage helpers. Storage can be blocked, full or hold bad JSON,
// so reading and writing must never crash the app.
const PREFIX = 'paradise-nursery:';

export const loadFromStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key));
  } catch {
    return null;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Not saved: the app still works for this visit
  }
};
