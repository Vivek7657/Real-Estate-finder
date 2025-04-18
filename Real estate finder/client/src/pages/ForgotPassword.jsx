import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Bounce, toast, ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"


const ForgotPassword = () => {

    const { register, handleSubmit } = useForm()
    const submitHandler = async (data) => {
        try {
            console.log("Forgot Password Data:", data);
            const res = await axios.post("/user/forgotpassword", data);
            console.log("API Response:", res.data);

            if (res.status === 200 && res.data.message === "Reset password link sent to your email") {
                toast.success("Reset password link sent to your email", {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "dark",
                    transition: Bounce,
                });

                // Refresh after 3 seconds (when toast finishes)
                setTimeout(() => {
                    window.location.reload();
                }, 3000);
            } else {
                toast.error("Failed to send reset password link. Try again.");
            }
        } catch (err) {
            console.error("Error in forgot password:", err);
            toast.error("Something went wrong. Try again.");
        }
    };

    return (
        <div>
            <div className="flex justify-center items-center h-screen">
                <ToastContainer
                    position="top-center"
                    autoClose={3000}
                    hideProgressBar={false}
                    pauseOnHover
                    draggable
                    theme="dark"
                    transition={Bounce}
                />
                <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" onSubmit={handleSubmit(submitHandler)} >
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                            {...register("email")}
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Send mail
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ForgotPassword
