import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

function getHeaders() {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`
  };
}

export async function fetchChatHistory() {
  const res = await axios.get(`${BASE_URL}/api/chat/history`, {
    headers: getHeaders(),
  });
  return res.data;
}

export async function sendChatMessage(message) {
  const res = await axios.post(
    `${BASE_URL}/api/chat/send`,
    { message },
    { headers: getHeaders() }
  );
  return res.data;
}
