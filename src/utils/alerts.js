import Swal from "sweetalert2";

export const successAlert = (message) => {
    return Swal.fire({
        icon: "success",
        title: "Success",
        text: message,
        confirmButtonColor: "#2563eb",
    });
};

export const errorAlert = (message) => {
    return Swal.fire({
        icon: "error",
        title: "Oops...",
        text: message,
        confirmButtonColor: "#dc2626",
    });
};

export const warningAlert = (message) => {
    return Swal.fire({
        icon: "warning",
        title: "Warning",
        text: message,
        confirmButtonColor: "#f59e0b",
    });
};

export const confirmAlert = (message) => {
    return Swal.fire({
        title: "Are you sure?",
        text: message,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes",
    });
};