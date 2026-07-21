import api from "./api";

export const getVendorDashboard = async () => {
    const res = await api.get("/vendor/dashboard");
    return res.data;
};

export async function getVendorBookings() {

    const res = await api.get("/vendor/bookings");

    return res.data;

}