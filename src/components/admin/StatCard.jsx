import {
    FaUsers,
    FaCalendarAlt,
    FaBuilding,
    FaMoneyBillWave,
    FaConciergeBell,
    FaClock,
    FaCheckCircle,
} from "react-icons/fa";

function StatCard({ title, value }) {

    const icons = {
        "Total Users": <FaUsers className="text-3xl text-blue-600" />,
        "Vendors": <FaUsers className="text-3xl text-purple-600" />,
        "Events": <FaCalendarAlt className="text-3xl text-green-600" />,
        "Venues": <FaBuilding className="text-3xl text-orange-600" />,
        "Services": <FaConciergeBell className="text-3xl text-pink-600" />,
        "Pending Events": <FaClock className="text-3xl text-yellow-500" />,
        "Confirmed Events": <FaCheckCircle className="text-3xl text-green-600" />,
        "Revenue": <FaMoneyBillWave className="text-3xl text-emerald-600" />,
    };

    return (

        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6">

            <div className="flex justify-between items-center">

                <div>

                    <p className="text-gray-500">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-2">

                        {value}

                    </h2>

                </div>

                {icons[title]}

            </div>

        </div>

    );

}