const STORAGE_KEY = "dagda_notas_admin";

export const getNotas = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

export const setNotas = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
