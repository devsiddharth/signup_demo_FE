import { useForm } from "react-hook-form";
import type { RegisterRequest } from "../interfaces/RegisterRequest";
import { serviceRegister } from "../services/AuthService";

import {
  FaUser,
  FaUserPlus,
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaLeaf,
} from "react-icons/fa";

function Register() {
  const { register, handleSubmit, reset } = useForm<RegisterRequest>();

  const onSubmit = (data: RegisterRequest) => {
    serviceRegister(data)
      .then(() => {
        alert("User registered successfully!");
        reset();
      })
      .catch(() => {
        alert("Unable to register user.");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-white to-lime-100 flex items-center justify-center px-6">

      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Side */}

        <div className="bg-gradient-to-br from-green-600 to-lime-500 text-white flex flex-col justify-center items-center p-10">

          <FaUserPlus className="text-7xl mb-6" />

          <h1 className="text-5xl font-extrabold">
            User Registration
          </h1>

          <p className="mt-6 text-center text-lg leading-8 text-green-100">
            A simple demo application built with
Spring Boot, React, TypeScript,
Axios and MySQL.
            <br />
            Register as a new user which helps us store
your information in the database.
          </p>

        </div>

        {/* Right Side */}

        <div className="p-10">

          <h2 className="text-3xl font-bold text-gray-800 text-center">
            Create New Account
          </h2>

          <p className="text-gray-500 text-center mt-2 mb-8">
            Fill in your details to register.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >

            {/* Name */}

            <div className="relative">

              <FaUser className="absolute left-4 top-4 text-green-600" />

              <input
                {...register("name")}
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />

            </div>

            {/* Email */}

            <div className="relative">

              <FaEnvelope className="absolute left-4 top-4 text-green-600" />

              <input
                type="email"
                {...register("email")}
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />

            </div>

            {/* Phone */}

            <div className="relative">

              <FaPhone className="absolute left-4 top-4 text-green-600" />

              <input
                type="number"
                {...register("phone")}
                placeholder="Phone Number"
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />

            </div>

            {/* Password */}

            <div className="relative">

              <FaLock className="absolute left-4 top-4 text-green-600" />

              <input
                type="password"
                {...register("password")}
                placeholder="Password"
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />

            </div>

            {/* Button */}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-lime-500 hover:from-green-700 hover:to-lime-600 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300 hover:scale-105"
            >
              Register
            </button>

          </form>

          <p className="text-center text-gray-500 mt-8">
            Already have an account?

            <span className="text-green-600 font-semibold ml-2 hover:underline cursor-pointer">
              Login page coming soon.
            </span>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;