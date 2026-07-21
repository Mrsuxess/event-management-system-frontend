import api from "./api";

export const getNotifications = async () => {
    const res = await api.get("/notifications");
    return res.data;
};

export const markAsRead = async (id) => {
    return await api.put(`/notifications/${id}/read`);
};

export const markAllAsRead = async () => {
    return await api.put("/notifications/read-all");
};

export const deleteNotification = async (id) => {
    return await api.delete(`/notifications/${id}`);
};