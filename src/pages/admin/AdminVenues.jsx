import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getVenues, deleteVenue } from "../../services/adminService";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";


export default function AdminVenues() {

    const [venues, setVenues] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadVenues();
    }, []);

    async function loadVenues() {
        const data = await getVenues();
        setVenues(data);
    }

    

    async function handleDelete(id) {

        const result = await Swal.fire({
            title: "Delete Venue?",
            icon: "warning",
            showCancelButton: true
        });

        if (!result.isConfirmed) return;

        await deleteVenue(id);

        Swal.fire("Deleted!", "", "success");

        loadVenues();
    }

    const filtered = venues.filter(v =>
        v.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <DashboardLayout>

            {/* <Link
    to="/admin/venues/create"
    className="bg-blue-600 text-white px-5 py-3 rounded-lg"
>
    Add Venue
</Link> */}

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-4xl font-bold">
                    Manage Venues
                </h1>

                <span>{venues.length} Venues</span>

            </div>

            {/* <Link
    to="/admin/venues/create"
    className="bg-blue-600 text-white px-5 py-3 rounded-lg"
>
    Add Venue
</Link> */}

            

            <input
                placeholder="Search venue..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                className="border p-3 rounded-lg w-80 mb-6"
            />

            <Link
    to="/admin/venues/create"
    className="bg-blue-600 text-white px-5 py-3 rounded-lg"
>
    Add Venue
</Link>

            <div className="grid lg:grid-cols-3 gap-6">

                {filtered.map((venue)=>(

                   
                    <div
                        key={venue.id}
                        className="bg-white rounded-xl shadow p-6"
                    >
                         <img
    src={`http://127.0.0.1:8000/storage/${venue.image}`}
    alt={venue.name}
    className="w-full h-44 object-cover rounded-lg mb-4"
/>


                        <h2 className="text-2xl font-bold">
                            {venue.name}
                        </h2>

                        <p className="mt-3">

                            ₦{Number(venue.price).toLocaleString()}

                        </p>

                        <p>

                            Capacity: {venue.capacity}

                        </p>

                        <div className="flex gap-2 justify-center">

    <Link
        to={`/admin/venues/${venue.id}/edit`}
        className="bg-yellow-500 text-white px-3 py-2 rounded"
    >
        Edit
    </Link>

    <button
        onClick={() => handleDelete(venue.id)}
        className="bg-red-600 text-white px-3 py-2 rounded"
    >
        Delete
    </button>

</div>

                    </div>

                ))}

            </div>

        </DashboardLayout>

    );

}