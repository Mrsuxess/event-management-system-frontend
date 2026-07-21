import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getVendorDashboard } from "../../services/vendorService";
import Loader from "../../components/ui/Loader";

export default function VendorDashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        const data = await getVendorDashboard();
        setStats(data);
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

            <h1 className="text-4xl font-bold">

                Vendor Dashboard

            </h1>

            <p className="text-gray-500 mb-8">

                Welcome Vendor

            </p>

            <div className="grid md:grid-cols-2 gap-6">

                <Card
                    title="My Services"
                    value={stats.services}
                />

                <Card
                    title="Categories"
                    value={stats.categories}
                />

            </div>

            <div className="bg-white rounded-xl shadow mt-10 p-6">

                <h2 className="text-2xl font-bold mb-5">

                    Latest Services

                </h2>

                {stats.latest_services.map(service => (

                    <div
                        key={service.id}
                        className="flex justify-between border-b py-4"
                    >

                        <span>

                            {service.title}

                        </span>

                        <span>

                            {service.category?.name}

                        </span>
                        {service.availability ? (
    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
        Available
    </span>
) : (
    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
        Unavailable
    </span>
)}

                    </div>

                ))}

            </div>

        </DashboardLayout>

    );
}

function Card({ title, value }) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">

                {title}

            </p>

            <h2 className="text-4xl font-bold mt-2">

                {value}

            </h2>

        </div>

    );
}