import axios from "axios";

const API_BASE = "https://swapi.dev/api";

export const getPeople = async (page = 1) => {
  const response = await axios.get(`${API_BASE}/people/?page=${page}`);
  return response.data;
};

export const getPersonById = async (id: string) => {
  const response = await axios.get(`${API_BASE}/people/${id}/`);
  return response.data;
};

export const getPlanets = async (url = "https://swapi.dev/api/planets/") => {
  const response = await axios.get(url);
  return response.data;
};
