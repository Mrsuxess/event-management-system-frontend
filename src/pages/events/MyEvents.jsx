import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getMyEvents } from "../../services/eventService";
import Swal from "sweetalert2";
import { deleteEvent } from "../../services/eventService";
import StatusBadge from "../../components/common/StatusBadge";
import downloadReceipt from "../../utils/downloadReceipt";



export default function MyEvents() {

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");

const [status, setStatus] = useState("all");

    useEffect(() => {

        loadEvents();

    }, []);

    async function loadEvents() {

        try {

            const data = await getMyEvents();

            setEvents(data);

        } catch (err) {

            console.log(err);

        }

    }

    const handleDelete = async (id) => {

    const result = await Swal.fire({

        title: "Delete Event?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        confirmButtonText: "Delete",

    });

    if (!result.isConfirmed) return;

    try {

        await deleteEvent(id);

        Swal.fire({

            icon: "success",

            title: "Deleted",

            text: "Event deleted successfully.",

        });

        loadEvents();

    } catch (err) {

        Swal.fire({

            icon: "error",

            title: "Error",

            text:
                err.response?.data?.message ||
                "Unable to delete event.",

        });


       
    }

};

 const filteredEvents = events.filter((event) => {

    const matchesSearch =

        event.event_name
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        event.event_type
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (event.venue?.name || "")
            .toLowerCase()
            .includes(search.toLowerCase());

    const matchesStatus =

        status === "all" ||

        event.status === status;

    return matchesSearch && matchesStatus;

});

    return (

        <DashboardLayout>

            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
                <div className="flex gap-4">

    <input

        type="text"

        placeholder="Search events..."

        value={search}

        onChange={(e) => setSearch(e.target.value)}

        className="border rounded-lg px-4 py-2 w-64"

    />

    <select

        value={status}

        onChange={(e) => setStatus(e.target.value)}

        className="border rounded-lg px-4 py-2"

    >

        <option value="all">

            All Status

        </option>

        <option value="pending">

            Pending

        </option>

        <option value="confirmed">

            Confirmed

        </option>

        <option value="completed">

            Completed

        </option>

        <option value="cancelled">

            Cancelled

        </option>

    </select>

</div>

                <h1 className="text-3xl font-bold">

                    My Events

                </h1>

                <Link
                    to="/events/create"
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg"
                >
                    + Create Event
                </Link>

            </div>

            {filteredEvents.length === 0? (

                <div className="bg-white rounded-xl shadow p-12 text-center">

                    <h2 className="text-2xl font-semibold">

                        No matching events found.

                    </h2>

                    <p className="mt-3 text-gray-500">

                        Create your first event to get started.

                    </p>

                </div>

            ) : (

                <div className="grid lg:grid-cols-2 gap-6">

                    {filteredEvents.map((event) => (

    <div
        key={event.id}
        className="bg-white rounded-xl shadow hover:shadow-lg transition"
    >

        <Link
            to={`/events/${event.id}`}
            className="block p-6"
        >

            <h2 className="text-2xl font-bold">
                {event.event_name}
            </h2>

            <p className="mt-3">
                <strong>Type:</strong> {event.event_type}
            </p>

            <p>
                <strong>Date:</strong> {event.event_date}
            </p>

            <p>
                <strong>Venue:</strong> {event.venue?.name}
            </p>

            <p>
                <strong>Total Cost:</strong> ₦
                {Number(event.total_cost ?? 0).toLocaleString()}
            </p>

            <p className="mt-3">

    <strong>Status:</strong>{" "}

    <StatusBadge status={event.status} />

</p>

        </Link>

        <div className="flex gap-3 px-6 pb-6">

            <Link
                to={`/events/${event.id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                View
            </Link>

            <Link
    to={`/events/${event.id}/edit`}
    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
>
    Edit
</Link>
<button

    onClick={() => downloadReceipt(event)}

    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"

>

    Download Receipt

</button>

            <button
    onClick={() => handleDelete(event.id)}
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
>
    Delete
</button>

        </div>

    </div>

))}

                </div>

            )}

        </DashboardLayout>

    );

}