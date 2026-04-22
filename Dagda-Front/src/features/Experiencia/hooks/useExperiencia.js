import { useState, useCallback, useEffect } from "react";
import { 
  fetchExperiencia, 
  createExperiencia, 
  deleteExperiencia 
} from "../services/experienciaService.js";

export function useExperiencia() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar datos al montar el componente
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchExperiencia();
      setItems(data);
    } catch (err) {
      setError(err.message || "Error al cargar experiencias");
      console.error("Error fetching experiencia:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Agregar nueva experiencia
  const add = useCallback(async (entry) => {
    try {
      setLoading(true);
      setError(null);
      const newItem = await createExperiencia(entry);
      setItems(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message || "Error al crear experiencia");
      console.error("Error creating experiencia:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Eliminar experiencia
  const remove = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      await deleteExperiencia(id);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      setError(err.message || "Error al eliminar experiencia");
      console.error("Error deleting experiencia:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { items, add, remove, refresh, loading, error };
}
