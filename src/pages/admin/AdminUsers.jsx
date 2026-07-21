import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getUsers } from "../../services/adminService";
import Swal from "sweetalert2";
import { deleteUser } from "../../services/adminService";

export default function AdminUsers() {

    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {
        const data = await getUsers();
        setUsers(data);
    }

    const filteredUsers = users.filter((user) => {

    const matchesSearch =

        user.name.toLowerCase().includes(search.toLowerCase()) ||

        user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =

        role === "all" ||

        user.role === role;

    return matchesSearch && matchesRole;

});

async function handleDelete(id) {

    const result = await Swal.fire({

        title: "Delete User?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        confirmButtonText: "Delete",

    });

    if (!result.isConfirmed) return;

    try {

        const res = await deleteUser(id);

        Swal.fire({

            icon: "success",

            title: "Deleted",

            text: res.message,

        });

        loadUsers();

    } catch (err) {

        Swal.fire({

            icon: "error",

            title: "Error",

            text:

                err.response?.data?.message ||

                "Unable to delete user.",

        });

    }

}

    return (
        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">
                Manage Users
            </h1>

            <div className="flex gap-4 mb-6">

    <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-lg px-4 py-2 w-72"
    />

    <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border rounded-lg px-4 py-2"
    >
        <option value="all">All Roles</option>
        <option value="admin">Admin</option>
        <option value="vendor">Vendor</option>
        <option value="user">User</option>
    </select>

</div>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="text-left p-4">Name</th>

                            <th>Email</th>

                            <th>Phone</th>

                            <th>Role</th>

                            <th>Joined</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredUsers.map(user => (

                            <tr key={user.id} className="border-t">

                                <td className="p-4">
                                    {user.name}
                                </td>

                                <td>{user.email}</td>

                                <td>{user.phone}</td>

                                <td>
                                    <span className={`px-3 py-1 rounded-full text-white text-sm ${
                                        user.role === "admin"
                                            ? "bg-red-600"
                                            : user.role === "vendor"
                                            ? "bg-blue-600"
                                            : "bg-green-600"
                                    }`}>
                                        {user.role}
                                    </span>
                                </td>

                                <td>
                                    {new Date(user.created_at).toLocaleDateString()}
                                </td>


                                <td>

    {user.role !== "admin" && (

        <button

            onClick={() => handleDelete(user.id)}

            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"

        >

            Delete

        </button>

    )}

</td>
                    

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>
    );
}