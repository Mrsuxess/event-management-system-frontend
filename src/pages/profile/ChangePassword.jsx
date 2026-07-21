import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { changePassword } from "../../services/profileService";
import Swal from "sweetalert2";

export default function ChangePassword() {

    const [form, setForm] = useState({

        current_password: "",

        password: "",

        password_confirmation: "",

    });

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const res = await changePassword(form);

            Swal.fire({
                icon: "success",
                title: res.message
            });

            setForm({

                current_password: "",

                password: "",

                password_confirmation: "",

            });

        } catch (err) {

            Swal.fire({
                icon: "error",
                title: err.response.data.message
            });

        }

    }

    return (

        <DashboardLayout>

            <div className="max-w-xl mx-auto bg-white shadow rounded-xl p-8">

                <h1 className="text-3xl font-bold mb-8">

                    Change Password

                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="password"
                        name="current_password"
                        placeholder="Current Password"
                        value={form.current_password}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="New Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="password"
                        name="password_confirmation"
                        placeholder="Confirm Password"
                        value={form.password_confirmation}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <button
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                    >

                        Update Password

                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}