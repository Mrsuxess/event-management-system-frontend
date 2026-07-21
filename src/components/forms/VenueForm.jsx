import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function VenueForm({
    initialData = {},
    onSubmit,
    loading,
}) {

    const [name, setName] = useState(initialData.name || "");
    const [location, setLocation] = useState(initialData.location || "");
    const [address, setAddress] = useState(initialData.address || "");
    const [capacity, setCapacity] = useState(initialData.capacity || "");
    const [price, setPrice] = useState(initialData.price || "");
    const [description, setDescription] = useState(initialData.description || "");
    const [status, setStatus] = useState(
        initialData.status ?? true
    );
    const [image, setImage] = useState(null);

    function submit(e) {
        e.preventDefault();

        const formData = new FormData();

        formData.append("name", name);
        formData.append("location", location);
        formData.append("address", address);
        formData.append("capacity", capacity);
        formData.append("price", price);
        formData.append("description", description);
        formData.append("status", status ? 1 : 0);

        if (image) {
            formData.append("image", image);
        }

        onSubmit(formData);
    }

    return (
        <form onSubmit={submit} className="space-y-5">

            <Input
                label="Venue Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <Input
                label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            />

            <Input
                label="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
            />

            <Input
                label="Capacity"
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
            />

            <Input
                label="Price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <div>
                <label>Description</label>

                <textarea
                    className="w-full border rounded-lg p-3"
                    rows="4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div>

                <label>Image</label>

                <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                />

            </div>

            <div>

                <label className="flex gap-3 items-center">

                    <input
                        type="checkbox"
                        checked={status}
                        onChange={(e) => setStatus(e.target.checked)}
                    />

                    Available

                </label>

            </div>

            <Button type="submit">

                {loading ? "Saving..." : "Save Venue"}

            </Button>

        </form>
    );
}