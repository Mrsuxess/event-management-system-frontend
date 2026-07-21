
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


import DashboardLayout from "../../components/layout/DashboardLayout";
import { getServices } from "../../services/serviceService";
import { attachServices } from "../../services/eventService";
import Swal from "sweetalert2";

export default function SelectServices() {

   

    const navigate = useNavigate();

    const { id } = useParams();

    const [services, setServices] = useState([]);

    const [selected, setSelected] = useState([]);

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

    const toggleService = (id) => {

    if (selected.includes(id)) {

        setSelected(

            selected.filter(item => item !== id)

        );

    } else {

        setSelected([

            ...selected,

            id

        ]);

    }

};

const total = services
    .filter(service => selected.includes(service.id))
    .reduce((sum, service) => sum + Number(service.price), 0);


    const saveServices = async () => {

    if (selected.length === 0) {

        Swal.fire({

            icon: "warning",

            title: "Select at least one service"

        });

        return;

    }

    try {

        const res = await attachServices(

            id,

            selected

        );

        Swal.fire({

            icon: "success",

            title: "Success",

            text: res.message

        });

        // navigate("/dashboard");
        navigate(`/events/${id}/checkout`);

    } catch (err) {

        Swal.fire({

            icon: "error",

            title: "Error",

            text:
                err.response?.data?.message ||
                "Something went wrong"

        });

    }

};



    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">

                Select Vendor Services

            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {services.map(service => (

                    <div
    key={service.id}
    className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition duration-300 ${
        selected.includes(service.id)
            ? "border-blue-600"
            : "border-gray-200"
    }`}
>

    <img
        src={
            service.image
                ? `http://127.0.0.1:8000/storage/${service.image}`
                : "https://placehold.co/600x350?text=Service"
        }
        alt={service.title}
        className="w-full h-52 object-cover"
    />

    <div className="p-5">

        <h2 className="text-xl font-bold">
            {service.title}
        </h2>

        <p className="text-gray-500 mt-2 line-clamp-3">
            {service.description}
        </p>

        <div className="mt-4 flex justify-between items-center">

            <span className="text-2xl font-bold text-blue-600">
                ₦{Number(service.price).toLocaleString()}
            </span>

            <label className="flex items-center gap-2">

                <input
                    type="checkbox"
                    checked={selected.includes(service.id)}
                    onChange={() => toggleService(service.id)}
                />

                Select

            </label>

        </div>

    </div>

</div>

                ))}

            </div>

            <div className="mt-10 bg-white rounded-xl shadow p-6">

    <h2 className="text-2xl font-bold">

        Booking Summary

    </h2>

    <p className="mt-4">

        Selected Services:

        <strong>

            {" "}

            {selected.length}

        </strong>

    </p>

    <p className="mt-2 text-3xl font-bold text-green-600">

        ₦{total.toLocaleString()}

    </p>

    <button
    onClick={saveServices}
    className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg"
>

    Save & Continue

</button>

</div>

        </DashboardLayout>

    );

}