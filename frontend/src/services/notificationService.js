import axios from "axios";

const API = "https://collect-dd4h.onrender.com";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token) return {};

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// GET notifications
export const getNotifications = async () => {
  const res = await axios.get(`${API}/notifications`, getAuthHeaders());
  return res.data;
};

// unread count
export const getUnreadCount = async () => {
  const res = await axios.get(`${API}/notifications/unread-count`, getAuthHeaders());
  return res.data;
};

// mark read
export const markAsRead = async (id) => {
  const res = await axios.patch(
    `${API}/notifications/${id}/read`,
    {},
    getAuthHeaders()
  );
  return res.data;
};

// delete
export const deleteNotification = async (id) => {
  const res = await axios.delete(
    `${API}/notifications/${id}`,
    getAuthHeaders()
  );
  return res.data;
};