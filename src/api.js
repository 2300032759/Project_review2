import axios from "axios";

const API_BASE_URL = "http://localhost:9091/api"; 

export const signupUser = (data) => axios.post(`${API_BASE_URL}/signup`, data);
export const loginUser = (data) => axios.post(`${API_BASE_URL}/login`, data);

export const getUserProfile = (id) => axios.get(`${API_BASE_URL}/users/${id}`);
export const updateUserProfile = (id, data) => axios.put(`${API_BASE_URL}/users/${id}`, data);

export const getAccounts = () => axios.get(`${API_BASE_URL}/bank/accounts`);
export const getTransactions = () => axios.get(`${API_BASE_URL}/bank/transactions`);
export const deposit = (data) => axios.post(`${API_BASE_URL}/bank/deposit`, data);
export const withdraw = (data) => axios.post(`${API_BASE_URL}/bank/withdraw`, data);
export const transfer = (data) => axios.post(`${API_BASE_URL}/bank/transfer`, data);
