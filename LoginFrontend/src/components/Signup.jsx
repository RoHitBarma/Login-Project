import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {

  const [signupData, setSignupData] = useState({
    userName: "",
    email: "",
    password: ""
  })
  const navigate = useNavigate();

  const handleChange = (e) => {
    setSignupData({...signupData, [e.target.name]: e.target.value})
  }

  const handleSignup = async (e) => {
    e.preventDefault()

    if(!signupData.userName || !signupData.email || !signupData.password){
      alert("All fields are required")
      return;
    }   

    console.log("Signup Data: ", signupData)

    try{
      const res = await fetch("http://localhost:8000/api/v1/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });

      const data = await res.json();
      console.log("Response:", data);

      if(res.ok){
        alert("Signup Successfull!")
      }else{
        alert(data.message)
      }
    } catch (error) {
      console.log(error)
    }

    navigate("/login", { state: { userName: signupData.userName } })
  }

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h2>


        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          {/* Username */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-semibold mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              name="userName"
              value={signupData.userName}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-semibold mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              name="email"
              value={signupData.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              name="password"
              value={signupData.password}
              onChange={handleChange}
            />
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-600 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
