// services/produtoService.js
import axios from "axios";

const API_URL = "http://localhost:3000/produtos";

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const getProdutos = async () => {
  const response = await axios.get(API_URL, {
    headers: getAuthHeader(),
  });
  return response.data;
};

export const getProdutoById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
};

export const createProduto = async (produto) => {
  const response = await axios.post(API_URL, produto, {
    headers: getAuthHeader(),
  });
  return response.data;
};

export const updateProduto = async (id, produto) => {
  const response = await axios.put(`${API_URL}/${id}`, produto, {
    headers: getAuthHeader(),
  });
  return response.data;
};

export const deleteProduto = async (id) => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeader(),
  });
};