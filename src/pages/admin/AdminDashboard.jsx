import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/ui/Loader";
import DashboardCharts from "../../components/admin/DashboardCharts";



export default function AdminDashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        try {
            const res = await api.get("/admin/dashboard");
            setStats(res.data);
        } catch (err) {
            console.log(err);
        }
    }

    if (!stats) {

    return (

        <DashboardLayout>

            <Loader />

        </DashboardLayout>

    );

}

    return (

        <DashboardLayout>

            <div className="mb-8">

                <h1 className="text-4xl font-bold">
                    Admin Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Welcome Administrator
                </p>

            </div>

            {/* Statistics */}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                <StatCard title="Total Users" value={stats.users} />

                <StatCard title="Vendors" value={stats.vendors} />

                <StatCard title="Events" value={stats.events} />

                <StatCard title="Venues" value={stats.venues} />

                <StatCard title="Services" value={stats.services} />

                <StatCard title="Pending Events" value={stats.pending_events} />

                <StatCard title="Confirmed Events" value={stats.confirmed_events} />

                <StatCard title="Revenue" value={`₦${Number(stats.total_revenue).toLocaleString()}`} />

            </div>

            {/* Recent Events */}

            <div className="bg-white rounded-xl shadow mt-10 p-6">

                <h2 className="text-2xl font-bold mb-5">

                    Recent Events

                </h2>

                <table className="w-full">

                    <thead>

                        <tr className="border-b">

                            <th className="text-left py-3">Event</th>

                            <th className="text-left">User</th>

                            <th className="text-left">Status</th>

                            <th className="text-right">Cost</th>

                        </tr>

                    </thead>

                    <tbody>

                        {stats.recent_events.map(event => (

                            <tr
                                key={event.id}
                                className="border-b"
                            >

                                <td className="py-4">

                                    {event.event_name}

                                </td>

                                <td>

                                    {event.user?.name}

                                </td>

                                <td>

                                    <span
                                        className={`px-3 py-1 rounded-full text-white text-sm
                                        ${
                                            event.status === "confirmed"
                                                ? "bg-green-600"
                                                : event.status === "pending"
                                                ? "bg-yellow-500"
                                                : event.status === "completed"
                                                ? "bg-blue-600"
                                                : "bg-red-600"
                                        }`}
                                    >

                                        {event.status}

                                    </span>

                                </td>

                                <td className="text-right">

                                    ₦{Number(event.total_cost).toLocaleString()}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
            <DashboardCharts stats={stats} />

        </DashboardLayout>

    );

}

function StatCard({ title, value }) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">

                {title}

            </p>

            <h2 className="text-4xl font-bold mt-3">

                {value}

            </h2>

        </div>

    );

}