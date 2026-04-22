const STORAGE_KEY = "dagda_experiencia";

export const getExperiencia = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

export const setExperiencia = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
