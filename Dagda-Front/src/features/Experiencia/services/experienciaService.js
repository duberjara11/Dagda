/**
 * Servicio de Experiencia - API REST con Spring Boot.
 * Endpoints: /api/experiences
 */
import axios from "@/lib/axios.js";

const ENDPOINT = "/api/experiences";

/**
 * Obtiene todas las experiencias
 * @returns {Promise<Array>}
 */
export const fetchExperiencia = async () => {
  const response = await axios.get(ENDPOINT);
  return response.data;
};

/**
 * Crea una nueva experiencia
 * @param {Object} data - { company, role, startDate, endDate, description, developerId, technologiesIds }
 * @returns {Promise<Object>}
 */
export const createExperiencia = async (data) => {
  const response = await axios.post(ENDPOINT, data);
  return response.data;
};

/**
 * Actualiza una experiencia existente
 * @param {number} id
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const updateExperiencia = async (id, data) => {
  const response = await axios.put(`${ENDPOINT}/${id}`, data);
  return response.data;
};

/**
 * Elimina una experiencia
 * @param {number} id
 * @returns {Promise<void>}
 */
export const deleteExperiencia = async (id) => {
  await axios.delete(`${ENDPOINT}/${id}`);
};
