import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getServices, deleteService } from "../../services/adminService";
import Swal from "sweetalert2";

export default function AdminServices() {

    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadServices();
    }, []);

    async function loadServices() {
        const data = await getServices();
        setServices(data);
    }

    async function handleDelete(id) {

        const result = await Swal.fire({
            title: "Delete Service?",
            icon: "warning",
            showCancelButton: true
        });

        if (!result.isConfirmed) return;

        await deleteService(id);

        Swal.fire({
            icon: "success",
            title: "Deleted"
        });

        loadServices();
    }

    const filtered = services.filter(service =>
        service.title.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-4xl font-bold">

                    Manage Services

                </h1>

                <span>

                    {services.length} Services

                </span>

            </div>

            <input
                placeholder="Search service..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                className="border p-3 rounded-lg w-80 mb-6"
            />

            <div className="grid lg:grid-cols-3 gap-6">

                {filtered.map(service => (

                    <div
                        key={service.id}
                        className="bg-white rounded-xl shadow p-6"
                    >
                        <img
    src={
        service.image
            ? `http://127.0.0.1:8000/storage/${service.image}`
            : "https://placehold.co/600x350?text=Service"
    }
    alt={service.title}
    className="w-full h-52 object-cover rounded-lg mb-4"
/>

                        <h2 className="text-2xl font-bold">

                            {service.title}

                        </h2>

                        <p className="mt-3">

                            {service.category?.name}

                        </p>

                        <p>

                            ₦{Number(service.price).toLocaleString()}

                        </p>

                        <button
                            onClick={()=>handleDelete(service.id)}
                            className="bg-red-600 text-white mt-5 px-5 py-2 rounded"
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </DashboardLayout>

    );

}