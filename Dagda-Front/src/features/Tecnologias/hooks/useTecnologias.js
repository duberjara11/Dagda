import { useState, useCallback, useEffect } from "react";
import { 
  fetchTecnologias, 
  createTecnologia, 
  deleteTecnologia 
} from "../services/tecnologiasService.js";

export function useTecnologias() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar datos al montar el componente
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTecnologias();
      setItems(data);
    } catch (err) {
      setError(err.message || "Error al cargar tecnologías");
      console.error("Error fetching tecnologias:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Agregar nueva tecnología
  const add = useCallback(async (entry) => {
    try {
      setLoading(true);
      setError(null);
      const newItem = await createTecnologia(entry);
      setItems(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message || "Error al crear tecnología");
      console.error("Error creating tecnologia:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Eliminar tecnología
  const remove = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      await deleteTecnologia(id);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      setError(err.message || "Error al eliminar tecnología");
      console.error("Error deleting tecnologia:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { items, add, remove, refresh, loading, error };
}
