import React, { useEffect, useState } from "react";
import api from "../api/Api";

function MyServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", category: "", price: "", description: "" });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    api.get("/services/")
      .then(res => setServices(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/services/create/", form);
      setServices(prev => [...prev, res.data]);
      setForm({ name: "", category: "", price: "", description: "" });
      setAdding(false);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/services/${id}/`);
      setServices(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  if (loading) return <h2 className="p-6">Loading...</h2>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-indigo-700">My Services</h2>
        <button
          onClick={() => setAdding(!adding)}
          className="px-4 py-2 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition"
        >
          {adding ? "Cancel" : "+ Add Service"}
        </button>
      </div>

      {adding && (
        <form onSubmit={handleAdd} className="bg-white rounded-2xl shadow p-5 mb-6 flex flex-col gap-3">
          <input
            placeholder="Service name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
            className="w-full px-4 py-2 border border-indigo-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            required
            className="w-full px-4 py-2 border border-indigo-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">Select category</option>
            <option value="repairs">Repairs</option>
            <option value="cleaning">Cleaning</option>
            <option value="beauty">Beauty</option>
            <option value="delivery">Delivery</option>
            <option value="electrical">Electrical</option>
            <option value="plumbing">Plumbing</option>
            <option value="other">Other</option>
          </select>
          <input
            placeholder="Price (₹)"
            type="number"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
            className="w-full px-4 py-2 border border-indigo-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-2 border border-indigo-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="w-full py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
          >
            Save Service
          </button>
        </form>
      )}

      {services.length === 0 ? (
        <p className="text-gray-500">No services added yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {services.map(service => (
            <div key={service.id} className="bg-white rounded-2xl shadow p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800">{service.name}</h3>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full capitalize mt-1 inline-block">
                    {service.category}
                  </span>
                  <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-indigo-600 font-bold">₹{service.price}</span>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="text-xs text-red-400 hover:text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyServices;