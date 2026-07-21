import api from "./api";

export const getServices = async () => {
    const res = await api.get("/services");
    return res.data;
};

export const getService = async (id) => {
    const res = await api.get(`/services/${id}`);
    return res.data;
};

export const createService = async (data) => {

    const formData = new FormData();

    Object.keys(data).forEach((key) => {

    if (key === "availability") {

        formData.append(key, data[key] ? 1 : 0);

    } else {

        formData.append(key, data[key]);

    }

});

    const res = await api.post("/services", formData, {

        headers: {

            "Content-Type": "multipart/form-data",

        },

    });

    return res.data;
};

export const updateService = async (id, data) => {

    const formData = new FormData();

    Object.keys(data).forEach((key) => {

    if (key === "availability") {

        formData.append(key, data[key] ? 1 : 0);

    } else {

        formData.append(key, data[key]);

    }

});
    // Laravel accepts POST + _method for file uploads
    formData.append("_method", "PUT");

    const res = await api.post(`/services/${id}`, formData, {

        headers: {

            "Content-Type": "multipart/form-data",

        },

    });

    return res.data;
};

export const deleteService = async (id) => {
    const res = await api.delete(`/services/${id}`);
    return res.data;
};