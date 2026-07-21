import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../services/api";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    role: "user",
    password: "",
    password_confirmation: "",
});

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const res = await api.post("/register", form);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            Swal.fire({
                icon: "success",
                title: "Registration Successful",
                text: "Welcome to EventHub!",
            });

            // navigate("/dashboard");

        navigate("/login");

        } catch (err) {

            Swal.fire({
                icon: "error",
                title: "Registration Failed",
                text:
                    err.response?.data?.message ||
                    "Something went wrong.",
            });

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex justify-center items-center">

            <div className="bg-white w-full max-w-md shadow-xl rounded-xl p-8">

                <h1 className="text-3xl font-bold text-center mb-8">

                    Create Your EventHub Account

                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        className="w-full border rounded-lg p-3"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="w-full border rounded-lg p-3"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <input
    type="text"
    name="phone"
    placeholder="Phone Number"
    className="w-full border rounded-lg p-3"
    value={form.phone}
    onChange={handleChange}
    required
/>

<input
    type="text"
    name="address"
    placeholder="Address"
    className="w-full border rounded-lg p-3"
    value={form.address}
    onChange={handleChange}
    required
/>

<select
    name="role"
    value={form.role}
    onChange={handleChange}
    className="w-full border rounded-lg p-3"
>
    <option value="user">Event Organizer</option>
    <option value="vendor">Vendor</option>
</select>

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="w-full border rounded-lg p-3"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password_confirmation"
                        placeholder="Confirm Password"
                        className="w-full border rounded-lg p-3"
                        value={form.password_confirmation}
                        onChange={handleChange}
                        required
                    />

                    <button
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center mt-6">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

}