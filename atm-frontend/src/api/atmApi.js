import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/atm",
});

export const loginAtm = (data) => api.post("/login", data);
export const getAccount = (accountNo) => api.get(`/account/${accountNo}`);
export const depositAmount = (data) => api.post("/deposit", data);
export const withdrawAmount = (data) => api.post("/withdraw", data);
export const transferAmount = (data) => api.post("/transfer", data);
export const changeAtmPin = (data) => api.put("/change-pin", data);
export const getTransactions = (accountNo) => api.get(`/transactions/${accountNo}`);

export default api;