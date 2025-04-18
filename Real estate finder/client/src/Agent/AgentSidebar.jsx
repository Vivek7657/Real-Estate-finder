"use client"

import { useEffect, useState } from "react"
import { Link, Outlet, useNavigate } from "react-router-dom"
import AgentNavbar from "./AgentNavbar"

const AgentSidebar = () => {
    const [isOpen, setIsOpen] = useState(true)
    const [activeMenu, setActiveMenu] = useState("dashboard")
    const navigate = useNavigate()

    useEffect(() => {
        // Set dashboard as active menu on initial load
        setActiveMenu("dashboard")
    }, [])

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
    }

    const handleLogout = () => {
        localStorage.removeItem("id")
        localStorage.removeItem("role")
        navigate("/")
    }

    return (
        <>
            <AgentNavbar />
            <aside className="app-sidebar">
                <div className="flex flex-col h-screen">
                    <div className="flex flex-1 overflow-hidden">
                        <div
                            className={`bg-gray-800 text-white ${isOpen ? "w-64" : "w-20"} transition-all duration-300 flex flex-col`}
                        >
                            <div className="p-4 flex justify-between items-center">
                                {isOpen && <h2 className="text-xl font-semibold">Agent Panel</h2>}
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
                                            to="/agent/dashboard"
                                            className={`flex items-center p-3 rounded-md ${activeMenu === "dashboard" ? "bg-green-700" : "hover:bg-gray-700"}`}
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
                                        <Link
                                            to="/agent/leads"
                                            className={`flex items-center p-3 rounded-md ${activeMenu === "leads" ? "bg-green-700" : "hover:bg-gray-700"}`}
                                            onClick={() => setActiveMenu("leads")}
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
                                                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                                />
                                            </svg>
                                            {isOpen && <span className="ml-3">Leads & Messages</span>}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/agent/viewmyprop"
                                            className={`flex items-center p-3 rounded-md ${activeMenu === "properties" ? "bg-green-700" : "hover:bg-gray-700"}`}
                                            onClick={() => setActiveMenu("properties")}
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
                                                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                                />
                                            </svg>
                                            {isOpen && <span className="ml-3">My Properties</span>}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/agent/addprop"
                                            className={`flex items-center p-3 rounded-md ${activeMenu === "add" ? "bg-green-700" : "hover:bg-gray-700"}`}
                                            onClick={() => setActiveMenu("add")}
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
                                                    d="M12 4v16m8-8H4"
                                                />
                                            </svg>
                                            {isOpen && <span className="ml-3">Add Property</span>}
                                        </Link>
                                    </li>
                                </ul>
                            </nav>

                            <div className="p-4 border-t border-gray-700">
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
                            </div>
                        </div>

                        <main className="flex-1 overflow-y-auto bg-gray-100">
                            <Outlet />
                        </main>
                    </div>
                </div>
            </aside>
        </>
    )
}

export default AgentSidebar

