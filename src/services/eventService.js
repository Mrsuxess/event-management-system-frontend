import api from "./api";

export const createEvent = async (data) => {
    const response = await api.post("/events", data);
    return response.data;
};

export const getMyEvents = async () => {
    const response = await api.get("/events");
    return response.data;
};

export const getEvent = async (id) => {
    const response = await api.get(`/events/${id}`);
    return response.data;
};

export const attachServices = async (eventId, services) => {
    const response = await api.post(`/events/${eventId}/services`, {
        services,
    });

    return response.data;
};

export const updateEvent = async (id, data) => {
    const response = await api.put(`/events/${id}`, data);
    return response.data;
};

export const deleteEvent = async (id) => {
    const response = await api.delete(`/events/${id}`);
    return response.data;
};

export const getCheckout = async (id) => {

    const response = await api.get(`/events/${id}/checkout`);

    return response.data;

};

export const confirmBooking = async (id) => {

    const response = await api.post(`/events/${id}/confirm`);

    return response.data;

};

export const getDashboardStats = async () => {

    const response = await api.get("/dashboard/stats");

    return response.data;

};