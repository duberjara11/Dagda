const STORAGE_KEY = "dagda_tecnologias";

export const getTecnologias = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

export const setTecnologias = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
