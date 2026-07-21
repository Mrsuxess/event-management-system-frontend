import api from "./api";

export async function logout() {

    const res = await api.post("/logout");

    return res.data;

}