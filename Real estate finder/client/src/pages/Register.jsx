"use client"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { Bounce, toast, ToastContainer } from "react-toastify"
import axios from "axios"
import "react-toastify/dist/ReactToastify.css"
import { useState } from "react"

export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()
  const password = watch("password", "")
  const [isLoading, setIsLoading] = useState(false)

  const submitHandler = async (data) => {
    // Simplify the data we're sending to the server
    const userData = {
      firstName: data.firstName,
      lastName: data.lastName,
      age: data.age,
      email: data.email,
      password: data.password,
      status: true,
      // Use the exact role ID string without any manipulation
      roleId: data.role === "Agent" ? "67c73d51f4a21fd4c6f57448" : "67be0acdc6a4c46c4e5fa438",
    }

    console.log("Form Data to be sent:", userData)

    try {
      setIsLoading(true)
      const res = await axios.post("/user", userData)
      console.log("API Response:", res.data)

      // Check if user was created successfully by looking for the user data in the response
      if (res.status === 201 && res.data && res.data.data) {
        toast.success("Signed up successfully!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Bounce,
        })

        // Set a timeout to navigate to login page
        setTimeout(() => {
          navigate("/login")
        }, 3000)
      } else {
        toast.error("Registration failed. Please try again.")
      }
    } catch (error) {
      console.error("Error details:", error)

      // Even if there's a 500 error but the user was created in the database,
      // we can check localStorage or make a separate request to verify
      // For now, let's just show a more helpful message
      toast.error("There was an issue with registration. If you can't log in, please contact support.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Create an Account</h1>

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
            { label: "First Name", name: "firstName", type: "text" },
            { label: "Last Name", name: "lastName", type: "text" },
            { label: "Age", name: "age", type: "number" },
            {
              label: "Email",
              name: "email",
              type: "email",
              validation: {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              },
            },
            {
              label: "Password",
              name: "password",
              type: "password",
              validation: {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              },
            },
            {
              label: "Confirm Password",
              name: "confPassword",
              type: "password",
              validation: {
                required: "Please confirm your password",
                validate: (value) => value === password || "Passwords do not match",
              },
            },
          ].map(({ label, name, type, validation }) => (
            <div key={name}>
              <label className="block text-gray-700 font-medium">{label}:</label>
              <input
                type={type}
                placeholder={`Enter ${label.toLowerCase()}`}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                {...register(name, validation || { required: `${label} is required` })}
              />
              {errors[name] && <span className="text-red-500 text-sm">{errors[name].message}</span>}
            </div>
          ))}

          <div>
            <label className="block text-gray-700 font-medium">User Type:</label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="userType"
                  value="User"
                  className="mr-2"
                  defaultChecked
                  {...register("role")}
                />
                Buyer
              </label>
              <label className="flex items-center">
                <input type="radio" name="userType" value="Agent" className="mr-2" {...register("role")} />
                Agent
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md font-semibold flex justify-center items-center"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-4 border-t-white border-gray-300 rounded-full animate-spin"></div>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <h5 className="text-center mt-4 text-gray-700">
          Already have an account?
          <Link to="/login" className="text-blue-500 font-medium ml-2 hover:underline">
            Log In
          </Link>
        </h5>
      </div>
    </div>
  )
}

