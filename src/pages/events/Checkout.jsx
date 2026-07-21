import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import StatusBadge from "../../components/common/StatusBadge";

import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getCheckout,
    confirmBooking,
} from "../../services/eventService";

export default function Checkout() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [checkout, setCheckout] = useState(null);

    useEffect(() => {

        loadCheckout();

    }, []);

    async function loadCheckout() {

        try {

            const data = await getCheckout(id);

            setCheckout(data);

        } catch (err) {

            console.log(err);

        }

        setLoading(false);

    }

    async function handleConfirm() {

        const result = await Swal.fire({

            title: "Confirm Booking?",

            text: "This will finalize your event booking.",

            icon: "question",

            showCancelButton: true,

            confirmButtonText: "Yes, Confirm"

        });

        if (!result.isConfirmed) return;

        try {

            const res = await confirmBooking(id);

            await Swal.fire({

                icon: "success",

                title: "Booking Confirmed",

                text: res.message

            });

            navigate(`/events/${id}`);
            navigate(`/dashboard`);

        } catch (err) {

            Swal.fire({

                icon: "error",

                title: "Error",

                text:
                    err.response?.data?.message ||
                    "Something went wrong"

            });

        }

    }

    if (loading) {

        return (

            <DashboardLayout>

                <h2>Loading...</h2>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="max-w-5xl mx-auto">

                <h1 className="text-4xl font-bold mb-8">

                    Checkout

                </h1>

                <div className="bg-white rounded-xl shadow p-8">

                    <h2 className="text-2xl font-bold">

                        {checkout.event.event_name}

                    </h2>

                    <p className="mt-3">

                        <strong>Type:</strong>{" "}

                        {checkout.event.event_type}

                    </p>

                    <p>

                        <strong>Date:</strong>{" "}

                        {checkout.event.event_date}

                    </p>

                    <p>

                        <strong>Guests:</strong>{" "}

                        {checkout.event.guest_count}

                    </p>

                    <hr className="my-6"/>

                    <h3 className="text-xl font-bold">

                        Venue

                    </h3>

                    <p className="mt-2">

                        {checkout.venue.name}

                    </p>

                    <p>

                        ₦{Number(checkout.venue.price).toLocaleString()}

                    </p>

                    <p className="mt-3">

    <strong>Status:</strong>{" "}

    <StatusBadge status={checkout.event.status} />

</p>

                    <hr className="my-6"/>

                    <h3 className="text-xl font-bold mb-4">

                        Selected Services

                    </h3>

                    {checkout.services.map(item => (

                        <div
                            key={item.id}
                            className="flex justify-between py-3 border-b"
                        >

                            <span>

                                {item.service.title}

                            </span>

                            <strong>

                                ₦{Number(item.price).toLocaleString()}

                            </strong>

                        </div>

                    ))}

                    <div className="flex justify-between mt-8">

                        <h2 className="text-3xl font-bold">

                            Total

                        </h2>

                        <h2 className="text-3xl font-bold text-green-600">

                            ₦{Number(
                                checkout.total_cost
                            ).toLocaleString()}

                        </h2>

                    </div>

                    <button

                        onClick={handleConfirm}

                        className="mt-8 w-full bg-blue-600 text-white py-4 rounded-xl text-lg"

                    >

                        Confirm Booking

                    </button>

                </div>

            </div>

        </DashboardLayout>

    );

}