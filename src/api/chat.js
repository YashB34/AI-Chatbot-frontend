import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// GET CHAT HISTORY
export async function fetchChatHistory() {
  const res = await axios.get(`${BASE_URL}/api/chat/history`);
  return res.data;
}

// SEND MESSAGE
export async function sendChatMessage(message) {
  const res = await axios.post(`${BASE_URL}/api/chat/send`, { message });
  return res.data;
}

// CLEAR CHAT
export async function clearChatHistory() {
  const res = await axios.delete(`${BASE_URL}/api/chat/clear`);
  return res.data;
}
