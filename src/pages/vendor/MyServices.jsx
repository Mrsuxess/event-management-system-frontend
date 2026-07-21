import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getServices,
    deleteService,
} from "../../services/serviceService";

export default function MyServices() {

    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadServices();
    }, []);

    async function loadServices() {
        try {
            const data = await getServices();
            setServices(data);
        } catch (err) {
            console.log(err);
        }
    }

    async function handleDelete(id) {

        const result = await Swal.fire({
            title: "Delete Service?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
        });

        if (!result.isConfirmed) return;

        try {

            await deleteService(id);

            Swal.fire(
                "Deleted!",
                "Service deleted successfully.",
                "success"
            );

            loadServices();

        } catch (err) {

            Swal.fire(
                "Error",
                err.response?.data?.message || "Something went wrong",
                "error"
            );

        }

    }

    const filteredServices = services.filter(service =>
        service.title.toLowerCase().includes(search.toLowerCase()) ||
        service.category?.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold">

                        My Services

                    </h1>

                    <p className="text-gray-500">

                        Manage all your services

                    </p>

                </div>

                <Link
                    to="/vendor/services/create"
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg"
                >
                    + New Service
                </Link>

            </div>

            <input
                className="border rounded-lg p-3 w-full mb-6"
                placeholder="Search services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredServices.map(service => (

                    //tr
                    
                    
                    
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

<p className="text-gray-500 mt-2">
    {service.category?.name}
</p>

<h3 className="text-3xl font-bold text-blue-600 mt-5">
    ₦{Number(service.price).toLocaleString()}
</h3>

<p className="mt-3">
    {service.description}
</p>

                        <h2 className="text-2xl font-bold">

                            {service.title}

                        </h2>

                        <p className="text-gray-500 mt-2">

                            {service.category?.name}

                        </p>

                        <h3 className="text-3xl font-bold text-blue-600 mt-5">

                            ₦{Number(service.price).toLocaleString()}

                        </h3>

                        <p className="mt-3">

                            {service.description}

                        </p>

                        <div className="flex gap-3 mt-6">

                            <Link
                                to={`/vendor/services/${service.id}/edit`}
                                className="bg-yellow-500 text-white px-4 py-2 rounded"
                            >
                                Edit
                            </Link>

                            <button
                                onClick={() => handleDelete(service.id)}
                                className="bg-red-600 text-white px-4 py-2 rounded"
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