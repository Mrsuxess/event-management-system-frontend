import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getProfile,
    updateProfile,
} from "../../services/profileService";
import Loader from "../../components/ui/Loader";
import Swal from "sweetalert2";

export default function Profile() {

    const [form, setForm] = useState({

        name: "",

        email: "",

        phone: "",

        address: "",

    });

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    useEffect(() => {

        loadProfile();

    }, []);

    async function loadProfile() {

        try {

            const user = await getProfile();

            setForm({

                name: user.name,

                email: user.email,

                phone: user.phone,

                address: user.address,

            });

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    }

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setSaving(true);

            const res = await updateProfile(form);

            Swal.fire({
                icon: "success",
                title: res.message
            });

        } catch (err) {

            console.log(err);

            Swal.fire({
                icon: "error",
                title: "Unable to update profile."
            });

        } finally {

            setSaving(false);

        }

    }

    if (loading) {

        return (

            <DashboardLayout>

               <Loader />

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="max-w-3xl mx-auto">

                <h1 className="text-4xl font-bold mb-8">

                    My Profile

                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-xl shadow p-8 space-y-6"
                >

                    <div>

                        <label className="font-semibold">

                            Full Name

                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            Email

                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            Phone

                        </label>

                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            Address

                        </label>

                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            rows="3"
                            className="w-full border rounded-lg p-3 mt-2"
                        />

                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
                    >

                        {saving

                            ? "Saving..."

                            : "Update Profile"}

                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}