import axios from "axios";

const API_URL = "http://localhost:3001";

export function getProducts(params) {
  return axios.get(API_URL + "/products", {
    params: params || {},
    timeout: 5000,
  });
}

export function getProductById(id) {
  return axios.get(API_URL + "/products/" + id, {
    timeout: 5000,
  });
}
