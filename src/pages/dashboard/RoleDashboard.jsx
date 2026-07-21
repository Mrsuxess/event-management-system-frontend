import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function RoleDashboard() {

    const { user, loading } = useAuth();

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (user.role === "admin") {
        return <Navigate to="/admin/dashboard" />;
    }

    if (user.role === "vendor") {
        return <Navigate to="/vendor/dashboard" />;
    }

    return <Navigate to="/user/dashboard" />;
}