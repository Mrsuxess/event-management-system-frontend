import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getVendorBookings } from "../../services/vendorService";

export default function VendorBookings() {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        loadBookings();

    }, []);

    async function loadBookings() {

        const data = await getVendorBookings();

        setBookings(data);

    }

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">

                My Bookings

            </h1>

            <div className="bg-white rounded-xl shadow">

                <table className="w-full">

                    <thead>

                        <tr className="border-b">

                            <th className="text-left p-4">Customer</th>

                            <th>Event</th>

                            <th>Venue</th>

                            <th>Price</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {bookings.map(item => (

                            <tr
                                key={item.id}
                                className="border-b"
                            >

                                <td className="p-4">

                                    {item.event?.user?.name}

                                </td>

                                <td>

                                    {item.event?.event_name}

                                </td>

                                <td>

                                    {item.event?.venue?.name}

                                </td>

                                <td>

                                    ₦{Number(item.price).toLocaleString()}

                                </td>

                                <td>

                                    {item.event?.status}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}