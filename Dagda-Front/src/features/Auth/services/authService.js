/**
 * Servicio de autenticación - API REST.
 * Endpoints: /api/auth
 */
import axios from "@/lib/axios.js";

const AUTH_ENDPOINT = "/api/auth";

/**
 * Login de administrador
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ token: string, name: string, email: string, role: string, developerId?: number }>}
 */
export const loginAdmin = async ({ email, password }) => {
  const response = await axios.post(`${AUTH_ENDPOINT}/login`, { email, password });
  return response.data;
};

/**
 * Registro de usuario (si el backend lo soporta)
 * @param {{ name: string, email: string, password: string, role: string }} data
 * @returns {Promise<Object>}
 */
export const registerUser = async (data) => {
  const response = await axios.post(`${AUTH_ENDPOINT}/register`, data);
  return response.data;
};
