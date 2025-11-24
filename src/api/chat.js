const BASE_URL = import.meta.env.VITE_BASE_URL;
import axios from "axios";

export async function fetchChatHistory() {
  const res = await axios.get(`${BASE_URL}/history`);
  return res.data;
}

export async function sendChatMessage(message) {
  const res = await axios.post(`${BASE_URL}/send`, { message });
  return res.data;
}

export async function clearChatHistory() {
  const res = await axios.delete(`${BASE_URL}/clear`);
  return res.data;
}
