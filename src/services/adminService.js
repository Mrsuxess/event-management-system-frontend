import api from "./api";

export const getDashboard = async () => {
    const res = await api.get("/admin/dashboard");
    return res.data;
};

export const getUsers = async () => {
    const res = await api.get("/admin/users");
    return res.data;
};

export const getEvents = async () => {
    const res = await api.get("/admin/events");
    return res.data;
};

export const confirmEvent = async (id) => {
    const res = await api.put(`/admin/events/${id}/confirm`);
    return res.data;
};

export const cancelEvent = async (id) => {
    const res = await api.put(`/admin/events/${id}/cancel`);
    return res.data;
};

// NEW
export const completeEvent = async (id) => {
    const res = await api.put(`/admin/events/${id}/complete`);
    return res.data;
};

export const deleteUser = async (id) => {
    const res = await api.delete(`/admin/users/${id}`);
    return res.data;
};

export const getVenues = async () => {
    const res = await api.get("/admin/venues");
    return res.data;
};

export const deleteVenue = async (id) => {
    const res = await api.delete(`/admin/venues/${id}`);
    return res.data;
};

export const getServices = async () => {
    const res = await api.get("/admin/services");
    return res.data;
};

export const deleteService = async (id) => {
    const res = await api.delete(`/admin/services/${id}`);
    return res.data;
};

export const createVenue = async (data) => {
    const res = await api.post("/venues", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

export const updateVenue = async (id, data) => {
    data.append("_method", "PUT");

    const res = await api.post(`/venues/${id}`, data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

export const getVenue = async (id) => {
    const res = await api.get(`/venues/${id}`);
    return res.data;
};