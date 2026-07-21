


import {
    FaHome,
    FaCalendarAlt,
    FaBuilding,
    FaConciergeBell,
    FaBell,
    FaUser,
    FaSignOutAlt,
    FaUsers,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
// import { logout } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Sidebar() {

    const { user, setUser, logout} = useAuth();

const navigate = useNavigate();

async function handleLogout() {

    const result = await Swal.fire({

        title: "Logout",

        text: "Are you sure you want to logout?",

        icon: "question",

        showCancelButton: true,

        confirmButtonText: "Logout",

    });

    if (!result.isConfirmed) return;

    await logout();

    Swal.fire({

        icon: "success",

        title: "Logged Out Successfully",

        timer: 1200,

        showConfirmButton: false,

    });

    navigate("/login", { replace: true });

}

    return (

        <div className="w-72 bg-slate-900 text-white min-h-screen">

            <div className="text-3xl font-bold p-8">

                EventHub

            </div>

            <nav className="space-y-3 p-4">

                {/* Dashboard */}

                <Menu
                    icon={<FaHome />}
                    title="Dashboard"
                    to="/dashboard"
                />

                {/* USER MENU */}

                {user?.role === "user" && (
                    <>
                        <Menu
                            icon={<FaCalendarAlt />}
                            title="My Events"
                            to="/events"
                        />

                        {/* <Menu
                            icon={<FaBuilding />}
                            title="Venues"
                            to="/venues"
                        />

                        <Menu
                            icon={<FaConciergeBell />}
                            title="Services"
                            to="/services"
                        /> */}
                    </>
                )}

                {/* VENDOR MENU */}

                {user?.role === "vendor" && (
                    <>
                        <Menu
    icon={<FaConciergeBell />}
    title="My Services"
    to="/vendor/services"
/>

<Menu
    icon={<FaCalendarAlt />}
    title="My Bookings"
    to="/vendor/bookings"
/>
                    </>
                )}

                {/* ADMIN MENU */}

                {user?.role === "admin" && (
                    <>
                        <Menu
                            icon={<FaCalendarAlt />}
                            title="Manage Events"
                            to="/admin/events"
                        />

                        <Menu
                            icon={<FaUsers />}
                            title="Manage Users"
                            to="/admin/users"
                        />

                        <Menu
    icon={<FaBuilding />}
    title="Manage Venues"
    to="/admin/venues"
/>

                        <Menu
    icon={<FaConciergeBell />}
    title="Manage Services"
    to="/admin/services"
/>
                    </>
                )}

                {/* COMMON MENU */}

                <Menu
                    icon={<FaBell />}
                    title="Notifications"
                    to="/notifications"
                />

                <Menu
                    icon={<FaUser />}
                    title="Profile"
                    to="/profile"
                />

                <Menu
    icon={<FaUser />}
    title="Change Password"
    to="/change-password"
/>

                <button
    onClick={handleLogout}
    className="flex items-center gap-4 hover:bg-slate-800 rounded-xl p-4 transition w-full text-left"
>

    <FaSignOutAlt />

    <span>Logout</span>

</button>

            </nav>

        </div>

    );

}



// async function handleLogout() {

//     const result = await Swal.fire({

//         title: "Logout",

//         text: "Are you sure you want to logout?",

//         icon: "question",

//         showCancelButton: true,

//         confirmButtonText: "Logout",

//     });

//     if (!result.isConfirmed) return;

//     await logout();

//     Swal.fire({

//         icon: "success",

//         title: "Logged Out Successfully",

//         timer: 1200,

//         showConfirmButton: false,

//     });

//     navigate("/login", { replace: true });

// }



function Menu({ icon, title, to }) {

    return (

        <Link
            to={to}
            className="flex items-center gap-4 hover:bg-slate-800 rounded-xl p-4 transition"
        >

            {icon}

            <span>{title}</span>

        </Link>

    );

}

export default Sidebar;