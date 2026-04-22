import { useState, useCallback, useEffect } from "react";
import { fetchProyectos, createProyecto, deleteProyecto } from "../services/proyectosService.js";

export function useProyectos() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProyectos();
      setItems(data);
    } catch (err) {
      setError(err.message || "Error al cargar proyectos");
      console.error("Error fetching proyectos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (entry) => {
    try {
      setLoading(true);
      setError(null);
      const newItem = await createProyecto(entry);
      setItems((prev) => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message || "Error al crear proyecto");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      await deleteProyecto(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      setError(err.message || "Error al eliminar proyecto");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { items, loading, error, refresh, add, remove };
}
