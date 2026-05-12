import React, { useEffect, useState } from "react";
import api from "../api/Api";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null); // which service is being booked

  useEffect(() => {
    api.get("/services/")
      .then(res => setServices(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleBook = async (serviceId) => {
    try {
      await api.post("/bookings/create/", { service: serviceId });
      alert("Booking successful!");
    } catch (err) {
      console.log(err.response?.data);
      alert("Booking failed!");
    }
  };

  if (loading) return <h2 className="p-6">Loading services...</h2>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">All Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(service => (
          <div key={service.id} className="bg-white rounded-2xl shadow p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold text-gray-800">{service.name}</h3>
              <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full capitalize">
                {service.category}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-3">{service.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-indigo-600 font-bold text-lg">₹{service.price}</span>
              <button
                onClick={() => handleBook(service.id)}
                className="px-4 py-2 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;