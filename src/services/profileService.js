import api from "./api";

export const getProfile = async () => {
    const res = await api.get("/profile");
    return res.data.user;
};

export const updateProfile = async (data) => {
    const res = await api.put("/profile", data);
    return res.data;
};


export async function changePassword(data) {

    const res = await api.put(

        "/change-password",

        data

    );

    return res.data;

}