"use client"

import { useEffect, useState } from "react"
import { Link, Outlet, useNavigate } from "react-router-dom"

const AdminSidebar = () => {
    const [isOpen, setIsOpen] = useState(true)
    const [activeMenu, setActiveMenu] = useState("dashboard")
    const navigate = useNavigate()

    useEffect(() => {
        setActiveMenu("dashboard")
    }, [])

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
    }

    const handleLogout = () => {
        localStorage.removeItem("id")
        localStorage.removeItem("role")
        localStorage.removeItem("token")
        navigate("/")
    }

    return (
        <>
            <div className="flex flex-col h-screen">
                <div className="flex flex-1 overflow-hidden">
                    <div
                        className={`bg-gray-800 text-white ${isOpen ? "w-64" : "w-20"} transition-all duration-300 flex flex-col`}
                    >
                        <div className="p-4 flex justify-between items-center">
                            {isOpen && <h2 className="text-xl font-semibold">Admin Panel</h2>}
                            <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-gray-700">
                                {isOpen ? (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>

                        <nav className="flex-1 overflow-y-auto">
                            <ul className="px-2 py-4 space-y-1">
                                <li>
                                    <Link
                                        to="/admin/dashboard"
                                        className={`flex items-center p-3 rounded-md ${activeMenu === "dashboard" ? "bg-purple-700" : "hover:bg-gray-700"}`}
                                        onClick={() => setActiveMenu("dashboard")}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                                            />
                                        </svg>
                                        {isOpen && <span className="ml-3">Dashboard</span>}
                                    </Link>
                                </li>
                                <li>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center p-3 rounded-md hover:bg-gray-700 w-full"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                            />
                                        </svg>
                                        {isOpen && <span className="ml-3">Logout</span>}
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    <main className="flex-1 overflow-y-auto bg-gray-100">
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    )
}

export default AdminSidebar 