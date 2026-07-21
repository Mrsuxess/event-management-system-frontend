import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";

export default function DashboardCharts({ stats }) {

    const pieData = [

        {
            name: "Pending",
            value: stats.pending_events,
        },

        {
            name: "Confirmed",
            value: stats.confirmed_events,
        },

        {
            name: "Completed",
            value: stats.completed_events,
        },

        {
            name: "Cancelled",
            value: stats.cancelled_events,
        },

    ];

    const revenueData = [

        {
            name: "Revenue",
            revenue: stats.total_revenue,
        },

    ];

    const COLORS = [

        "#FACC15",

        "#22C55E",

        "#3B82F6",

        "#EF4444",

    ];

    return (

        <div className="grid lg:grid-cols-2 gap-8 mt-10">

            {/* Event Status */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-bold mb-5">

                    Event Status

                </h2>

                <ResponsiveContainer width="100%" height={300}>

                    <PieChart>

                        <Pie

                            data={pieData}

                            dataKey="value"

                            outerRadius={100}

                            label

                        >

                            {

                                pieData.map((entry, index) => (

                                    <Cell

                                        key={index}

                                        fill={COLORS[index]}

                                    />

                                ))

                            }

                        </Pie>

                        <Tooltip />

                    </PieChart>

                </ResponsiveContainer>

            </div>

            {/* Revenue */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-bold mb-5">

                    Revenue

                </h2>

                <ResponsiveContainer width="100%" height={300}>

                    <BarChart data={revenueData}>

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="name" />

                        <YAxis />

                        <Tooltip />

                        <Bar dataKey="revenue" />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </div>

    );

}