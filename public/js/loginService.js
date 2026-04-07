import { fetchConfig } from "./apiConfig.js";

export const login = async (data) => await fetchConfig("Login", data)
export const registrar = async (data) => await fetchConfig("Insertar", data)
