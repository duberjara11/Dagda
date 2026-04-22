const STORAGE_KEY = "dagda_educacion";

export const getEducacion = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

export const setEducacion = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
