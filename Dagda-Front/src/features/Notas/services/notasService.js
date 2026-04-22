/**
 * Servicio de Notas - API REST con Spring Boot.
 * Endpoints: /api/notes
 */
import axios from "@/lib/axios.js";

const ENDPOINT = "/api/notes";

/**
 * Obtiene todas las notas
 * @returns {Promise<Array>}
 */
export const fetchNotas = async () => {
  const response = await axios.get(ENDPOINT);
  return response.data;
};

/**
 * Crea una nueva nota
 * @param {Object} data - { title, content, developerId }
 * @returns {Promise<Object>}
 */
export const createNota = async (data) => {
  const response = await axios.post(ENDPOINT, data);
  return response.data;
};

/**
 * Actualiza una nota existente
 * @param {number} id
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const updateNota = async (id, data) => {
  const response = await axios.put(`${ENDPOINT}/${id}`, data);
  return response.data;
};

/**
 * Elimina una nota
 * @param {number} id
 * @returns {Promise<void>}
 */
export const deleteNota = async (id) => {
  await axios.delete(`${ENDPOINT}/${id}`);
};
