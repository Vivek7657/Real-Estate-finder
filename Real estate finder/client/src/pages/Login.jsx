"use client"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { Bounce, toast, ToastContainer } from "react-toastify"
import axios from "axios"
import "react-toastify/dist/ReactToastify.css"
import { useState } from "react"

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const validationSchema = {
    email: {
      required: "Email is required",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Enter a valid email",
      },
    },
    password: {
      required: "Password is required",
    },
  }

  const submitHandler = async (data) => {
    console.log("Login Data:", data)
    try {
      setIsLoading(true)
      const res = await axios.post("/user/login", data)
      console.log("API Response:", res.data)

      if (res.status === 200 && res.data.message === "login success" && res.data.data) {
        toast.success("Login successful!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Bounce,
        })

        localStorage.setItem("id", res.data.data._id)
        localStorage.setItem("role", res.data.data.roleId?.name || "")

        setTimeout(() => navigate(res.data.data.roleId?.name === "agent" ? "/agent" : "/user"), 3000)
      } else {
        toast.error("Invalid credentials. Try again.")
      }
    } catch (error) {
      toast.error("Login failed. Check your email & password.")
      console.error("Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-400 to-blue-500 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Welcome Back</h1>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          pauseOnHover
          draggable
          theme="dark"
          transition={Bounce}
        />

        <form className="space-y-5" onSubmit={handleSubmit(submitHandler)}>
          {[
            { label: "Email", name: "email", type: "email" },
            { label: "Password", name: "password", type: "password" },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label className="block text-gray-700 font-medium">{label}:</label>
              <input
                type={type}
                placeholder={`Enter ${label.toLowerCase()}`}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                {...register(name, validationSchema[name])}
              />
              {errors[name] && <span className="text-red-500 text-sm">{errors[name].message}</span>}
            </div>
          ))}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-all shadow-md font-semibold flex justify-center items-center"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-4 border-t-white border-gray-300 rounded-full animate-spin"></div>
            ) : (
              "Login"
            )}
          </button>

          <div>
            <Link to="/forgotpassword" className="text-blue-500 font-medium ml-2 hover:underline">
              Forgot Password
            </Link>
          </div>
        </form>

        <h5 className="text-center mt-4 text-gray-700">
          Don't have an account?
          <Link to="/register" className="text-blue-500 font-medium ml-2 hover:underline">
            Sign Up
          </Link>
        </h5>
      </div>
    </div>
  )
}

