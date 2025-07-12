// src/pages/Booking.jsx
import { useEffect, useState } from "react";

const Booking = () => {
  const [slots, setSlots] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/bookings/availability")
      .then(res => res.json())
      .then(data => setSlots(data))
      .catch(err => console.error("Error fetching slots:", err));
  }, []);

  const handleSlotSelect = (id) => {
    setSelectedSlotId(id);
  };

  const handleBooking = () => {
    const slot = slots.find(s => s.id === selectedSlotId);
    if (!slot) return alert("No slot selected");

    fetch("http://localhost:5000/api/bookings/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`, // Adjust as per your token storage
      },
      body: JSON.stringify({
        date: slot.date,
        service: "Consultation", // Or let user choose
      }),
    })
      .then(res => res.json())
      .then(data => {
        alert("Booking successful!");
      })
      .catch(err => {
        console.error("Booking failed:", err);
        alert("Booking failed.");
      });
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">📅 Available Time Slots</h2>

      {slots.length === 0 ? (
        <p className="text-gray-500 text-center">No slots available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {slots.map(slot => (
            <button
              key={slot.id}
              onClick={() => handleSlotSelect(slot.id)}
              className={`p-4 border rounded-lg shadow-md text-left transition-all
                ${selectedSlotId === slot.id ? "bg-blue-500 text-white" : "bg-white hover:bg-blue-100"}
              `}
            >
              <p className="font-semibold">
                {new Date(slot.date).toLocaleDateString()}
              </p>
              <p>
                {slot.from} - {slot.to}
              </p>
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 text-center">
        <button
          onClick={handleBooking}
          disabled={!selectedSlotId}
          className={`px-6 py-2 rounded text-white font-semibold
            ${selectedSlotId ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"}
          `}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default Booking;
