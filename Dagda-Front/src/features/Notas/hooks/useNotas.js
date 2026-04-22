import { useState, useCallback, useEffect } from "react";
import { 
  fetchNotas, 
  createNota, 
  deleteNota 
} from "../services/notasService.js";

export function useNotas() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar datos al montar el componente
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNotas();
      setItems(data);
    } catch (err) {
      setError(err.message || "Error al cargar notas");
      console.error("Error fetching notas:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Agregar nueva nota
  const add = useCallback(async (entry) => {
    try {
      setLoading(true);
      setError(null);
      const newItem = await createNota(entry);
      setItems(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message || "Error al crear nota");
      console.error("Error creating nota:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Eliminar nota
  const remove = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      await deleteNota(id);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      setError(err.message || "Error al eliminar nota");
      console.error("Error deleting nota:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { items, add, remove, refresh, loading, error };
}
