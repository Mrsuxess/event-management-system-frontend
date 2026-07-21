import jsPDF from "jspdf";

export default function downloadReceipt(event) {

    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(20);
    doc.text("EVENT BOOKING RECEIPT", 20, y);

    y += 15;

    doc.setFontSize(12);

    doc.text(`Booking ID: #${event.id}`, 20, y);

    y += 10;

    doc.text(`Status: ${event.status}`, 20, y);

    y += 15;

    doc.text("Event Information", 20, y);

    y += 10;

    doc.text(`Event Name: ${event.event_name}`, 20, y);

    y += 10;

    doc.text(`Type: ${event.event_type}`, 20, y);

    y += 10;

    doc.text(`Date: ${event.event_date}`, 20, y);

    y += 10;

    doc.text(`Guests: ${event.guest_count}`, 20, y);

    y += 15;

    doc.text("Venue", 20, y);

    y += 10;

    doc.text(
        `${event.venue?.name || "N/A"} - ₦${Number(event.venue?.price || 0).toLocaleString()}`,
        20,
        y
    );

    y += 15;

    doc.text("Vendor Services", 20, y);

    y += 10;

    if (event.event_services?.length) {

        event.event_services.forEach(service => {

            doc.text(

                `• ${service.service?.title} - ₦${Number(service.price).toLocaleString()}`,

                25,

                y

            );

            y += 10;

        });

    } else {

        doc.text("No Services Selected", 25, y);

        y += 10;

    }

    y += 10;

    doc.setFontSize(15);

    doc.text(

        `TOTAL: ₦${Number(event.total_cost).toLocaleString()}`,

        20,

        y

    );

    y += 20;

    doc.setFontSize(10);

    doc.text(

        `Generated: ${new Date().toLocaleString()}`,

        20,

        y

    );

    doc.save(`Booking-${event.id}.pdf`);

}