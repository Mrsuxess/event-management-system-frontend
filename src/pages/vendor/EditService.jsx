import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getService,
    updateService,
} from "../../services/serviceService";
import { getCategories } from "../../services/categoryService";
import Swal from "sweetalert2";

export default function EditService() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({
        category_id: "",
        title: "",
        description: "",
        price: "",
        availability: true,
        max_bookings: 1,
        image: null,
    });

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {

        const cats = await getCategories();
        setCategories(cats);

        const service = await getService(id);

        setForm({
            category_id: service.category_id,
            title: service.title,
            description: service.description,
            price: service.price,
            availability: service.availability,
            max_bookings: service.max_bookings,
        });

    }
function handleChange(e) {

    const { name, value, files, type, checked } = e.target;

    if (type === "file") {

        setForm({
            ...form,
            [name]: files[0],
        });

        return;
    }

    if (type === "checkbox") {

        setForm({
            ...form,
            [name]: checked,
        });

        return;
    }

    setForm({
        ...form,
        [name]: value,
    });

}
    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await updateService(id, form);

            Swal.fire(
                "Updated",
                "Service updated successfully.",
                "success"
            );

            navigate("/vendor/services");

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

                Edit Service

            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl shadow p-8 space-y-6"
            >

                <select
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    className="border rounded-lg w-full p-3"
                >

                    {categories.map(category => (

                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>

                    ))}

                </select>

                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="border rounded-lg w-full p-3"
                />

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="border rounded-lg w-full p-3"
                    rows="5"
                />

                <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    className="border rounded-lg w-full p-3"
                />

                <input
                    type="number"
                    name="max_bookings"
                    value={form.max_bookings}
                    onChange={handleChange}
                    className="border rounded-lg w-full p-3"
                />

                <div>

    <label>Replace Image</label>

    <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleChange}
        className="border rounded-lg w-full p-3"
    />

</div>
<div className="flex items-center gap-3">

    <input
        type="checkbox"
        name="availability"
        checked={form.availability}
        onChange={handleChange}
    />

    <label>Available for Booking</label>

</div>

                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg">
                    Update Service
                </button>

            </form>

        </DashboardLayout>

    );

}