import api from "./api";

export const getVenues = () =>
    api.get("/venues");

export const getAvailableVenues = (date) =>
    api.get(`/venues/available?date=${date}`);

export const getVenue = (id) =>
    api.get(`/venues/${id}`);