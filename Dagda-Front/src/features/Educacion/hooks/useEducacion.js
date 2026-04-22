import { useState, useCallback, useEffect } from "react";
import { 
  fetchEducacion, 
  createEducacion, 
  deleteEducacion 
} from "../services/educacionService.js";

export function useEducacion() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar datos al montar el componente
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchEducacion();
      setItems(data);
    } catch (err) {
      setError(err.message || "Error al cargar educación");
      console.error("Error fetching educacion:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Agregar nueva educación
  const add = useCallback(async (entry) => {
    try {
      setLoading(true);
      setError(null);
      const newItem = await createEducacion(entry);
      setItems(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message || "Error al crear educación");
      console.error("Error creating educacion:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Eliminar educación
  const remove = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      await deleteEducacion(id);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      setError(err.message || "Error al eliminar educación");
      console.error("Error deleting educacion:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { items, add, remove, refresh, loading, error };
}
