import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getEvent } from "../../services/eventService";
import StatusBadge from "../../components/common/StatusBadge";
import downloadReceipt from "../../utils/downloadReceipt";
import Loader from "../../components/ui/Loader";

export default function EventDetails() {

    const { id } = useParams();

    const [event, setEvent] = useState(null);

    useEffect(() => {

        loadEvent();

    }, []);

    async function loadEvent() {

        try {

            const data = await getEvent(id);

            setEvent(data);

        } catch (err) {

            console.log(err);

        }

    }

    if (!event) {

        return <DashboardLayout>
           <Loader />
            </DashboardLayout>;

    }

    const venuePrice = Number(event.venue?.price || 0);

    const servicesTotal = event.event_services.reduce(

        (sum, item) => sum + Number(item.price),

        0

    );

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold">

                {event.event_name}

            </h1>

            <div className="mt-8 bg-white rounded-xl shadow p-8">

                <h2 className="text-2xl font-bold">

                    Event Information

                </h2>

                <p className="mt-3">

                    Type: {event.event_type}

                </p>

                <p>

                    Date: {event.event_date}

                </p>

                <p>

                    Guests: {event.guest_count}

                </p>

                <p>

                    Venue: {event.venue?.name}

                </p>

            </div>

            <div className="mt-8 bg-white rounded-xl shadow p-8">

                <h2 className="text-2xl font-bold mb-5">

                    Selected Services

                </h2>

                {

                    event.event_services.map(service => (

                        <div
                            key={service.id}
                            className="flex justify-between border-b py-4"
                        >

                            <span>

                                {service.service.title}

                            </span>

                            <strong>

                                ₦{Number(service.price).toLocaleString()}

                            </strong>

                        </div>

                    ))

                }

            </div>

            <div className="mt-8 bg-white rounded-xl shadow p-8">

                <h2 className="text-2xl font-bold">

                    Cost Summary

                </h2>

                <div className="flex justify-between mt-4">

                    <span>Venue</span>

                    <strong>

                        ₦{venuePrice.toLocaleString()}

                    </strong>

                </div>

                <div className="flex justify-between mt-2">

                    <span>Services</span>

                    <strong>

                        ₦{servicesTotal.toLocaleString()}

                    </strong>

                </div>

                <hr className="my-5"/>

                <div className="flex justify-between text-3xl font-bold">

                    <span>Total</span>

                    <span>

                        ₦{Number(event.total_cost).toLocaleString()}

                    </span>

                </div>

                <div className="mt-8 flex gap-4">

    <button
        onClick={() => downloadReceipt(event)}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
    >
        Download Receipt
    </button>

</div>

                <p>

    <strong>Status:</strong>{" "}

    <StatusBadge status={event.status} />

</p>

            </div>

        </DashboardLayout>

    );

}