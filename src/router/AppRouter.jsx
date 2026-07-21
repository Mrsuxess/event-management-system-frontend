import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";

import CreateEvent from "../pages/events/CreateEvent";

import ProtectedRoute from "./ProtectedRoute";

import SelectServices from "../pages/services/SelectServices";

import MyEvents from "../pages/events/MyEvents";

import EventDetails from "../pages/events/EventDetails";

import EditEvent from "../pages/events/EditEvent";

import Checkout from "../pages/events/Checkout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import VendorDashboard from "../pages/vendor/VendorDashboard";
import RoleDashboard from "../pages/dashboard/RoleDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminEvents from "../pages/admin/AdminEvents";
import AdminVenues from "../pages/admin/AdminVenues";
import AdminServices from "../pages/admin/AdminServices";
import MyServices from "../pages/vendor/MyServices";
import CreateService from "../pages/vendor/CreateService";
import EditService from "../pages/vendor/EditService";
import Profile from "../pages/profile/Profile";
import ChangePassword from "../pages/profile/ChangePassword";
import VendorBookings from "../pages/vendor/VendorBookings";
import AddVenue from "../pages/admin/AddVenue";
import EditVenue from "../pages/admin/EditVenue";
import Notifications from "../pages/notifications/Notifications";


function AppRouter() {

    return (

        <Routes>

            

            <Route path="/vendor/services" element={<MyServices />} />

            <Route path="/vendor/services/create" element={<CreateService />} />

            <Route path="/vendor/services/:id/edit" element={<EditService />} />

            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
    path="/events/:id/services"
    element={
        <ProtectedRoute>
            <SelectServices />
        </ProtectedRoute>
    }
/>

<Route
    path="/admin/venues/create"
    element={<AddVenue />}
/>
<Route
    path="/notifications"
    element={<Notifications />}
/>

<Route
    path="/admin/venues/:id/edit"
    element={<EditVenue />}
/>

<Route

    path="/vendor/bookings"

    element={<VendorBookings />}

/>

<Route

    path="/change-password"

    element={<ChangePassword />}

/>

<Route
    path="/admin/venues"
    element={<AdminVenues />}
/>

<Route
    path="/profile"
    element={<Profile />}
/>


<Route
    path="/vendor/dashboard"
    element={<VendorDashboard />}
/>
<Route
    path="/admin/services"
    element={<AdminServices />}
/>

            <Route
    path="/user/dashboard"
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    }
/>

<Route
    path="/admin/events"
    element={<AdminEvents />}
/>

<Route
    path="/admin/users"
    element={<AdminUsers />}
/>

<Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <RoleDashboard />
        </ProtectedRoute>
    }
/>

            <Route
    path="/events/:id/checkout"
    element={
        <ProtectedRoute>
            <Checkout />
        </ProtectedRoute>
    }
/>

            <Route
    path="/events/:id"
    element={
        <ProtectedRoute>
            <EventDetails />
        </ProtectedRoute>
    }
/>

            <Route
    path="/events"
    element={
        <ProtectedRoute>
            <MyEvents />
        </ProtectedRoute>
    }
/>

<Route
    path="/vendor/dashboard"
    element={
        <ProtectedRoute>
            <VendorDashboard />
        </ProtectedRoute>
    }
/>

<Route
    path="/events/:id/edit"
    element={
        <ProtectedRoute>
            <EditEvent />
        </ProtectedRoute>
    }
/>

<Route
    path="/admin/dashboard"
    element={
        <ProtectedRoute>
            <AdminDashboard />
        </ProtectedRoute>
    }
/>


           <Route
    path="/events/create"
    element={
        <ProtectedRoute>
            <CreateEvent />
        </ProtectedRoute>
    }
/>
        </Routes>

    );

}

export default AppRouter;