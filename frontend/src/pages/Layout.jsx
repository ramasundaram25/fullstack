import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router";

function Layout() {
  const token = localStorage.getItem("access");
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  return (
    <div>
      <nav className="bg-gray-800 p-4 shadow-md">
        <ul className="flex justify-end gap-6 text-white font-medium">
          <li>
            <Link to="/" className="hover:text-yellow-300 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="hover:text-yellow-300 transition-colors"
            >
              Services
            </Link>
          </li>
          
          {token ? (
            <>
              <li>
                <button onClick={() => navigate("/profile")} className="bg-green-800 text-white px-4 py-2 rounded-lg">Profile</button>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/signup"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Sign Up
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>

      <Outlet />
    </div>
  );
}

export default Layout;
