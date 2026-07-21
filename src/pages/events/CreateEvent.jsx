import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../services/api";
import { createEvent } from "../../services/eventService";
import Swal from "sweetalert2";

export default function CreateEvent() {
    const navigate = useNavigate();

    const [venues, setVenues] = useState([]);

    const [form, setForm] = useState({
        venue_id: "",
        event_name: "",
        event_type: "",
        event_date: "",
        guest_count: "",
        note: "",
    });

    useEffect(() => {
        loadVenues();
    }, []);

    const loadVenues = async () => {
        try {
            const res = await api.get("/venues");
            setVenues(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await createEvent(form);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: res.message,
            });

            navigate(`/events/${res.data.id}/services`);

        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: err.response?.data?.message || "Something went wrong",
            });
        }
    };

    return (
        <DashboardLayout>

            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">

                <h2 className="text-3xl font-bold mb-6">
                    Create Event
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <input
                        className="w-full border p-3 rounded"
                        placeholder="Event Name"
                        name="event_name"
                        onChange={handleChange}
                    />

                    <select
                        className="w-full border p-3 rounded"
                        name="event_type"
                        onChange={handleChange}
                    >
                        <option value="">Select Event Type</option>

                        <option>Wedding</option>
                        <option>Birthday</option>
                        <option>Conference</option>
                        <option>Burial</option>
                        <option>Party</option>
                        <option>Engagement</option>
                        <option>Other</option>

                    </select>

                    <input
                        type="date"
                        className="w-full border p-3 rounded"
                        name="event_date"
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        className="w-full border p-3 rounded"
                        placeholder="Guest Count"
                        name="guest_count"
                        onChange={handleChange}
                    />

                    {/* <select
                        className="w-full border p-3 rounded"
                        name="venue_id"
                        onChange={handleChange}
                    >
                        <option value="">Choose Venue</option>

                        {venues.map((venue) => (

                            <option
                                key={venue.id}
                                value={venue.id}
                            >
                                {venue.name} - ₦{venue.price}
                            </option>

                        ))}

                    </select> */}

                    <div className="grid md:grid-cols-2 gap-5">

{venues.map((venue)=>(

<div
key={venue.id}
onClick={()=>
setForm({
...form,
venue_id:venue.id
})
}
className={`rounded-xl shadow overflow-hidden cursor-pointer border-2

${form.venue_id==venue.id
?"border-blue-600"
:"border-gray-200"}

`}
>

<img

src={
venue.image
?`http://127.0.0.1:8000/storage/${venue.image}`
:"https://placehold.co/600x300?text=Venue"
}

className="h-48 w-full object-cover"
/>

<div className="p-4">

<h3 className="font-bold text-xl">

{venue.name}

</h3>

<p>

📍 {venue.location}

</p>

<p>

👥 {venue.capacity} Guests

</p>

<p className="font-bold text-blue-600 mt-2">

₦{Number(venue.price).toLocaleString()}

</p>

</div>

</div>

))}

</div>

                    <textarea
                        className="w-full border p-3 rounded"
                        placeholder="Note"
                        rows="4"
                        name="note"
                        onChange={handleChange}
                    />

                    <button
                        className="bg-blue-600 text-white px-6 py-3 rounded"
                    >
                        Continue
                    </button>

                </form>

            </div>

        </DashboardLayout>
    );
}