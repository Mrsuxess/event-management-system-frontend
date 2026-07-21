import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export function BookingProvider({ children }) {

    const [event, setEvent] = useState(null);

    const [venue, setVenue] = useState(null);

    const [services, setServices] = useState([]);

    const [total, setTotal] = useState(0);

    function addService(service) {

        const exists = services.find(item => item.id === service.id);

        if (exists) {

            removeService(service.id);

            return;

        }

        setServices([...services, service]);

    }

    function removeService(id) {

        setServices(
            services.filter(service => service.id !== id)
        );

    }

    return (

        <BookingContext.Provider
            value={{
                event,
                setEvent,
                venue,
                setVenue,
                services,
                setServices,
                addService,
                removeService,
                total,
                setTotal
            }}
        >

            {children}

        </BookingContext.Provider>

    );

}

export function useBooking() {

    return useContext(BookingContext);

}