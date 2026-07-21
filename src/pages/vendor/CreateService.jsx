import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { createService } from "../../services/serviceService";
import { getCategories } from "../../services/categoryService";
import Swal from "sweetalert2";

export default function CreateService() {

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
        loadCategories();
    }, []);

    async function loadCategories() {
        const data = await getCategories();
        setCategories(data);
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

            await createService(form);

            Swal.fire(
                "Success",
                "Service created successfully.",
                "success"
            );

            navigate("/vendor/services");

        } catch (err) {

    console.log(err.response?.data);

    Swal.fire({
        icon: "error",
        title: "Validation Error",
        text:
            err.response?.data?.errors
                ? Object.values(err.response.data.errors).flat().join("\n")
                : err.response?.data?.message || "Something went wrong",
    });

}

    }

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">

                Create Service

            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl shadow p-8 space-y-6"
            >

                <div>

                    <label>Category</label>

                    <select
                        name="category_id"
                        value={form.category_id}
                        onChange={handleChange}
                        className="border rounded-lg w-full p-3 mt-2"
                    >

                        <option value="">
                            Select Category
                        </option>

                        {categories.map(category => (

                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.name}
                            </option>

                        ))}

                    </select>

                </div>

                <div>

                    <label>Service Title</label>

                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        className="border rounded-lg w-full p-3 mt-2"
                    />

                </div>

                <div>

                    <label>Description</label>

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className="border rounded-lg w-full p-3 mt-2"
                        rows="5"
                    />

                </div>
                <div>

    <label>Service Image</label>

    <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleChange}
        className="border rounded-lg w-full p-3 mt-2"
    />

</div>

                <div>

                    <label>Price (₦)</label>

                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        className="border rounded-lg w-full p-3 mt-2"
                    />

                </div>

                <div>

                    <label>Maximum Bookings</label>

                    <input
                        type="number"
                        name="max_bookings"
                        value={form.max_bookings}
                        onChange={handleChange}
                        className="border rounded-lg w-full p-3 mt-2"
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

                <button
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg"
                >
                    Save Service
                </button>

            </form>

        </DashboardLayout>

    );

}