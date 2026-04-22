/**
 * Servicio de Tecnologías - API REST con Spring Boot.
 * Endpoints: /api/technologies
 */
import axios from "@/lib/axios.js";

const ENDPOINT = "/api/technologies";

/**
 * Obtiene todas las tecnologías
 * @returns {Promise<Array>}
 */
export const fetchTecnologias = async () => {
  const response = await axios.get(ENDPOINT);
  return response.data;
};

/**
 * Crea una nueva tecnología
 * @param {Object} data - { name, imgUrl }
 * @returns {Promise<Object>}
 */
export const createTecnologia = async (data) => {
  const response = await axios.post(ENDPOINT, data);
  return response.data;
};

/**
 * Actualiza una tecnología existente
 * @param {number} id
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const updateTecnologia = async (id, data) => {
  const response = await axios.put(`${ENDPOINT}/${id}`, data);
  return response.data;
};

/**
 * Elimina una tecnología
 * @param {number} id
 * @returns {Promise<void>}
 */
export const deleteTecnologia = async (id) => {
  await axios.delete(`${ENDPOINT}/${id}`);
};
