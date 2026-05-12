import axios from "axios";
import React, { useEffect, useState } from "react";

function Home() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const categories = [...new Set(services.map((s) => s.category))];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/services/");
        setServices(response.data);
      } catch (error) {
        console.log("Error fetching services:", error);
      }
    };
    fetchServices();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams()
    if (search)params.append("search",search)
    if (activeCategory)params.append("category",activeCategory)

    console.log("Search:", search, "Category:", activeCategory);
    axios.get(`http://127.0.0.1:8000/services/?${params}`)
    .then(res =>setServices(res.data))
    .catch(err => console.log(err))
    
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-100 to-pink-200 flex items-center px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <div>
          <span className="inline-block bg-white text-indigo-600 text-sm font-semibold px-4 py-2 rounded-full shadow mb-6">
            Trusted by 10,000+ customers
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-6">
            Book Trusted <span className="text-indigo-600">Services</span>
            <br />
            Anytime, Anywhere
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
            Find trusted professionals for home repair, beauty, tutoring,
            maintenance and more. Book instantly in just a few clicks.
          </p>

          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row bg-white rounded-2xl shadow-lg overflow-hidden max-w-2xl"
          >
            <input
              type="text"
              placeholder="Search for a service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-6 py-4 text-gray-700 outline-none text-base"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all"
            >
              Search
            </button>
          </form>
        </div>

        {/* Right Content */}
        <div className="hidden md:flex justify-center">
          <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold text-indigo-700 mb-6">
              Popular Services
            </h3>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {categories.map((category) => (
                <div
                  key={category}
                  className={`bg-white rounded-xl shadow p-4 cursor-pointer transition-all hover:shadow-md ${
                    activeCategory === category ? "ring-2 ring-indigo-500" : ""
                  }`}
                >
                  <h3 className="text-lg font-bold">{category}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
