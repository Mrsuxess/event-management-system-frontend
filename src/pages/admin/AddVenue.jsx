import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import VenueForm from "../../components/forms/VenueForm";
import { createVenue } from "../../services/adminService";
import { successAlert } from "../../utils/alerts";



export default function AddVenue() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            await createVenue(formData);

            await successAlert("Venue created successfully.");
            navigate("/admin/venues");

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    }

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">

                Add Venue

            </h1>

            <VenueForm

                onSubmit={handleSubmit}

                loading={loading}

            />

        </DashboardLayout>

    );

}