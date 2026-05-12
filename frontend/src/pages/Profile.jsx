import api from '../api/Api'
import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router";

function Profile() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()
  
  useEffect(()=>{
    const fetchProfile = async () => {
  try {
    const response = await api.get("/profile/")

    setUser(response.data)

  } catch (error) {
    console.log("error:", error.response?.data)
  } finally {
    setIsLoading(false)
  }
}    

fetchProfile()

  },[])
  if (isLoading){
    return(
      <h2>data is loading</h2>
    )
  }
  if (!user) {
  return <h2>Could not load profile</h2>
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">
          My Profile
        </h2>
        <div className="space-y-3 text-gray-700">
          <p>
            <span className="font-semibold text-indigo-600">Username:</span>{" "}
            {user.username}
          </p>

          <p>
            <span className="font-semibold text-indigo-600">Email:</span>{" "}
            {user.email}
          </p>
          <p>
            <span className="font-semibold text-indigo-600">Phone:</span>{" "}
            {user.phone}
          </p>
          <p>
            <span className="font-semibold text-indigo-600">Role:</span>{" "}
            {user.role}
          </p>
        </div>
        <div className="mt-6 space-y-3">
          {user.role ==="provider" ? (
            <>
              <button className="w-full py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
               onClick={() => navigate("/my-services")}>
                My Services
              </button>

              <button className="w-full py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition" 
              onClick={() => navigate("/my-services")}>
                Add Service
              </button>
              <button className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition" 
            onClick={() => navigate("/my-bookings")}>
              My Bookings
            </button>
            </>
          ):(
            <button className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition" 
            onClick={() => navigate("/my-bookings")}>
              My Bookings
            </button>
          )}

          
        </div>
      </div>
    </div>
  )
}

export default Profile