/* ───────────── helpers de localStorage ───────────── */
export const getStored = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

export const setStored = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};
