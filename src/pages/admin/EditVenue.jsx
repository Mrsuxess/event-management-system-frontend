import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import VenueForm from "../../components/forms/VenueForm";
import { getVenue, updateVenue } from "../../services/adminService";
import Loader from "../../components/ui/Loader";
import Swal from "sweetalert2";

export default function EditVenue() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [venue, setVenue] = useState(null);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        loadVenue();

    }, []);

    async function loadVenue() {

        const data = await getVenue(id);

        setVenue(data);

    }

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            await updateVenue(id, formData);

            Swal.fire({
                icon: "success",
                title: "Venue updated successfully."
            });

            navigate("/admin/venues");

        }

        finally {

            setLoading(false);

        }

    }

    if (!venue) {

        return (

            <DashboardLayout>

                <Loader />

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">

                Edit Venue

            </h1>

            <VenueForm

                initialData={venue}

                onSubmit={handleSubmit}

                loading={loading}

            />

        </DashboardLayout>

    );

}