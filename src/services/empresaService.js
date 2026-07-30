// Servicio para consumir la API REST de Empresas

import axios from "axios";

// Dirección del backend Spring Boot
const API_URL = "http://localhost:8080/api/empresas";

// Consulta todas las empresas evitando respuestas guardadas en caché
export const obtenerEmpresas = async () => {
  return await axios.get(API_URL, {
    params: {
      fechaConsulta: Date.now(),
    },
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });
};

// Registra una empresa
export const guardarEmpresa = async (empresa) => {
  return await axios.post(API_URL, empresa);
};

// Actualiza una empresa
export const actualizarEmpresa = async (id, empresa) => {
  return await axios.put(`${API_URL}/${id}`, empresa);
};

// Elimina una empresa
export const eliminarEmpresa = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};