// This file contains the JavaScript code for the hotel booking application.
// It handles user interactions, form submissions, and dynamic content updates.

document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('booking-form');
    const resultContainer = document.getElementById('result');

    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const checkInDate = document.getElementById('check-in-date').value;
        const checkOutDate = document.getElementById('check-out-date').value;
        const roomType = document.getElementById('room-type').value;

        if (name && checkInDate && checkOutDate && roomType) {
            const bookingDetails = `
                <h3>Booking Confirmation</h3>
                <p>Name: ${name}</p>
                <p>Check-in Date: ${checkInDate}</p>
                <p>Check-out Date: ${checkOutDate}</p>
                <p>Room Type: ${roomType}</p>
            `;
            resultContainer.innerHTML = bookingDetails;
            bookingForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
});