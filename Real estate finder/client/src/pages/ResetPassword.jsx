import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useNavigate } from 'react-router-dom'
import { Bounce, toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const ResetPassword = () => {
    const token = useParams().token
    const navigate = useNavigate()
    const { register, handleSubmit } = useForm()

    const submitHandler = async (data) => {
        const obj = {
            token: token,
            password: data.password
        }

        try {
            const res = await axios.post("/user/resetpassword", obj)
            console.log("API Response:", res.data)

            if (res.status === 200 && res.data.message === "password updated successfully") {
                toast.success("Password updated successfully!", {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "dark",
                    transition: Bounce,
                })

                // Redirect to login page after toast
                setTimeout(() => {
                    navigate("/login")
                }, 3000)
            } else {
                toast.error("Failed to update password. Try again.")
            }
        } catch (err) {
            console.error("Reset password error:", err)
            toast.error("Something went wrong. Please try again.")
        }
    }

    return (
        <div>
            <ToastContainer />
            <h1 className="text-3xl font-bold text-center mt-10">Reset Password</h1>
            <div className="flex justify-center items-center h-screen">
                <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" onSubmit={handleSubmit(submitHandler)}>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            New Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter new password"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                            {...register("password")}
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Reset Password
                        </button>
                    </div>
                </form>
            </div>
            <div className="flex justify-center mt-4">
                <p className="text-gray-600">
                    Remembered your password?{' '}
                    <a href="/login" className="text-blue-500 hover:underline">
                        Sign In
                    </a>
                </p>
            </div>
        </div>
    )
}

export default ResetPassword
