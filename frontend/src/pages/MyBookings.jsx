import React, { useEffect, useState } from "react";
import api from "../api/Api";

const statusStyles = {
  pending:   "bg-yellow-100 text-yellow-700",
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/bookings/")
      .then(res => setBookings(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    try {
      await api.patch(`/bookings/${id}/`, { status: "cancelled" });
      setBookings(prev =>
        prev.map(b => b.id === id ? { ...b, status: "cancelled" } : b)
      );
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  if (loading) return <h2 className="p-6">Loading bookings...</h2>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">My Bookings</h2>

      {bookings.length === 0 ? (
        <p className="text-gray-500">No bookings yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-2xl shadow p-5">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">
                    Service #{booking.service}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    {new Date(booking.booked_at).toLocaleDateString("en-IN", {
                      day: "numeric", month: "short", year: "numeric"
                    })}
                  </p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusStyles[booking.status]}`}>
                  {booking.status}
                </span>
              </div>
              {booking.status === "pending" && (
                <button
                  onClick={() => handleCancel(booking.id)}
                  className="mt-3 w-full py-2 border border-red-300 text-red-500 text-sm rounded-lg hover:bg-red-50 transition"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;