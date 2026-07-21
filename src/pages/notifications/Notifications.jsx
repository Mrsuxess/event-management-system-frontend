import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
    getNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
} from "../../services/notificationService";

export default function Notifications() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {

        loadNotifications();

    }, []);

    async function loadNotifications() {

        try {

            const data = await getNotifications();

            setNotifications(data);

        } catch (error) {

            console.log(error);

        }

    }

    async function handleRead(id) {

        await markAsRead(id);

        loadNotifications();

    }

    async function handleReadAll() {

        await markAllAsRead();

        Swal.fire(

            "Done",

            "All notifications marked as read.",

            "success"

        );

        loadNotifications();

    }

    async function handleDelete(id) {

        const result = await Swal.fire({

            title: "Delete notification?",

            text: "This cannot be undone.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonText: "Delete",

        });

        if (!result.isConfirmed) return;

        await deleteNotification(id);

        Swal.fire(

            "Deleted!",

            "Notification removed.",

            "success"

        );

        loadNotifications();

    }

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-4xl font-bold">

                    Notifications

                </h1>

                <button

                    onClick={handleReadAll}

                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"

                >

                    Mark All Read

                </button>

            </div>

            {

                notifications.length === 0 ?

                (

                    <div className="bg-white rounded-xl shadow p-12 text-center">

                        <h2 className="text-2xl font-bold text-gray-500">

                            No Notifications

                        </h2>

                        <p className="text-gray-400 mt-3">

                            You're all caught up.

                        </p>

                    </div>

                )

                :

                (

                    <div className="space-y-5">

                        {

                            notifications.map(notification => (

                                <div

                                    key={notification.id}

                                    className={`rounded-xl shadow p-5 flex justify-between items-center

                                    ${notification.read_at

                                        ? "bg-gray-100"

                                        : "bg-white border-l-4 border-blue-600"

                                    }`}

                                >

                                    <div>

                                        <h3 className="font-bold text-lg">

                                            {notification.data.title}

                                        </h3>

                                        <p className="text-gray-600 mt-2">

                                            {notification.data.message}

                                        </p>

                                        <small className="text-gray-400">

                                            {

                                                new Date(

                                                    notification.created_at

                                                ).toLocaleString()

                                            }

                                        </small>

                                    </div>

                                    <div className="flex gap-3">

                                        {

                                            !notification.read_at &&

                                            (

                                                <button

                                                    onClick={() => handleRead(notification.id)}

                                                    className="bg-green-600 text-white px-4 py-2 rounded"

                                                >

                                                    Read

                                                </button>

                                            )

                                        }

                                        <button

                                            onClick={() => handleDelete(notification.id)}

                                            className="bg-red-600 text-white px-4 py-2 rounded"

                                        >

                                            Delete

                                        </button>

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </DashboardLayout>

    );

}