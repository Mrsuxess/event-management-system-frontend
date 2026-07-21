import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getDashboardStats } from "../../services/eventService";

export default function Dashboard() {

    const [stats, setStats] = useState({

        total_events: 0,

        upcoming_events: 0,

        confirmed_events: 0,

        total_spent: 0,

    });

    useEffect(() => {

        loadStats();

    }, []);

    async function loadStats() {

        try {

            const data = await getDashboardStats();

            setStats(data);

        } catch (err) {

            console.log(err);

        }

    }

    return (

        <DashboardLayout>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                <Card
                    title="Total Events"
                    number={stats.total_events}
                />

                <Card
                    title="Upcoming Events"
                    number={stats.upcoming_events}
                />

                <Card
                    title="Confirmed"
                    number={stats.confirmed_events}
                />

                <Card
                    title="Total Spending"
                    number={`₦${Number(stats.total_spent).toLocaleString()}`}
                />

            </div>

        </DashboardLayout>

    );

}

function Card({ title, number }) {

    return (

        <div className="bg-white rounded-xl shadow p-8">

            <h3 className="text-gray-500">

                {title}

            </h3>

            <h1 className="text-4xl font-bold mt-4">

                {number}

            </h1>

        </div>

    );

}