import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
    getEvents,
    confirmEvent,
    cancelEvent,
    completeEvent,
} from "../../services/adminService";

export default function AdminEvents() {

    const [events, setEvents] = useState([]);

    useEffect(() => {
        loadEvents();
    }, []);

    async function loadEvents() {
        try {
            const data = await getEvents();
            setEvents(data);
        } catch (err) {
            console.log(err);
        }
    }

    async function updateStatus(id, action, title) {

        const result = await Swal.fire({
            title,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes",
        });

        if (!result.isConfirmed) return;

        try {

            if (action === "confirm") {

                await confirmEvent(id);

            } else if (action === "cancel") {

                await cancelEvent(id);

            } else {

                await completeEvent(id);

            }

            Swal.fire(
                "Success",
                "Event updated successfully.",
                "success"
            );

            loadEvents();

        } catch (err) {

            Swal.fire(
                "Error",
                err.response?.data?.message || "Something went wrong",
                "error"
            );

        }

    }

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">

                Manage Events

            </h1>

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-4 text-left">Event</th>

                            <th className="p-4 text-left">Owner</th>

                            <th className="p-4 text-left">Venue</th>

                            <th className="p-4 text-left">Date</th>

                            <th className="p-4 text-left">Status</th>

                            <th className="p-4 text-right">Cost</th>

                            <th className="p-4 text-center">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {events.map((event) => (

                            <tr
                                key={event.id}
                                className="border-t"
                            >

                                <td className="p-4">

                                    {event.event_name}

                                </td>

                                <td>

                                    {event.user?.name}

                                </td>

                                <td>

                                    {event.venue?.name}

                                </td>

                                <td>

                                    {event.event_date}

                                </td>

                                <td>

                                    <span
                                        className={`px-3 py-1 rounded-full text-white text-sm
                                        ${
                                            event.status === "confirmed"
                                                ? "bg-green-600"
                                                : event.status === "completed"
                                                ? "bg-blue-600"
                                                : event.status === "cancelled"
                                                ? "bg-red-600"
                                                : "bg-yellow-500"
                                        }`}
                                    >

                                        {event.status}

                                    </span>

                                </td>

                                <td className="text-right pr-4">

                                    ₦{Number(event.total_cost).toLocaleString()}

                                </td>

                                <td>

                                    <div className="flex gap-2 justify-center">

                                        <Link
                                            to={`/events/${event.id}`}
                                            className="bg-blue-600 text-white px-3 py-1 rounded"
                                        >
                                            View
                                        </Link>

                                        <button
                                            onClick={() =>
                                                updateStatus(
                                                    event.id,
                                                    "confirm",
                                                    "Confirm this event?"
                                                )
                                            }
                                            className="bg-green-600 text-white px-3 py-1 rounded"
                                        >
                                            Confirm
                                        </button>

                                        <button
                                            onClick={() =>
                                                updateStatus(
                                                    event.id,
                                                    "complete",
                                                    "Mark as completed?"
                                                )
                                            }
                                            className="bg-indigo-600 text-white px-3 py-1 rounded"
                                        >
                                            Complete
                                        </button>

                                        <button
                                            onClick={() =>
                                                updateStatus(
                                                    event.id,
                                                    "cancel",
                                                    "Cancel this event?"
                                                )
                                            }
                                            className="bg-red-600 text-white px-3 py-1 rounded"
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}