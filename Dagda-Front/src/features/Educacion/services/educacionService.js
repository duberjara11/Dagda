/**
 * Servicio de Educación - API REST con Spring Boot.
 * Endpoints: /api/education
 */
import axios from "@/lib/axios.js";

const ENDPOINT = "/api/educations";

/**
 * Obtiene toda la educación
 * @returns {Promise<Array>}
 */
export const fetchEducacion = async () => {
  const response = await axios.get(ENDPOINT);
  return response.data;
};

/**
 * Crea una nueva entrada de educación
 * @param {Object} data - { institution, degree, fieldOfStudy, startDate, endDate, developerId, technologiesIds }
 * @returns {Promise<Object>}
 */
export const createEducacion = async (data) => {
  const response = await axios.post(ENDPOINT, data);
  return response.data;
};

/**
 * Actualiza una educación existente
 * @param {number} id
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const updateEducacion = async (id, data) => {
  const response = await axios.put(`${ENDPOINT}/${id}`, data);
  return response.data;
};

/**
 * Elimina una educación
 * @param {number} id
 * @returns {Promise<void>}
 */
export const deleteEducacion = async (id) => {
  await axios.delete(`${ENDPOINT}/${id}`);
};
