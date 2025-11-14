import { apiGet } from "./api";

export const getProductos = () => apiGet("/products");

