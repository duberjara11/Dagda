import axios from "@/lib/axios.js";

const ENDPOINT = "/api/projects";

export const fetchProyectos = async () => {
  const response = await axios.get(ENDPOINT);
  return response.data;
};

export const createProyecto = async (data) => {
  const response = await axios.post(ENDPOINT, data);
  return response.data;
};

export const updateProyecto = async (id, data) => {
  const response = await axios.put(`${ENDPOINT}/${id}`, data);
  return response.data;
};

export const deleteProyecto = async (id) => {
  await axios.delete(`${ENDPOINT}/${id}`);
};
