"use client"

import axios from "axios"
import { useEffect, useState } from "react"

export default function UserDashboard() {
    const [loading, setLoading] = useState(true)
    const [userData, setUserData] = useState(null)
    const [totalProperties, setTotalProperties] = useState(0)
    const [savedProperties, setSavedProperties] = useState(0)
    const [propertyAlerts, setPropertyAlerts] = useState(0)

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true)
                const userId = localStorage.getItem("id")

                // Fetch user data
                const userRes = await axios.get(`/user/${userId}`)
                setUserData(userRes.data.data)

                // Fetch all properties
                const propertiesRes = await axios.get("/property/getprop")
                setTotalProperties(propertiesRes.data.data.length)

                // Fetch saved properties
                const savedRes = await axios.get(`/saved-property/user/${userId}`)
                setSavedProperties(savedRes.data.data.length)

                setLoading(false)
            } catch (error) {
                console.error("Error fetching dashboard data:", error)
                setLoading(false)
            }
        }

        fetchDashboardData()
    }, [])

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        )
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-6">User Dashboard</h2>

            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-lg font-medium mb-4">Welcome back, {userData?.firstName || "User"}!</h3>
                <p className="text-gray-600 mb-2">
                    This is your dashboard where you can browse properties, save your favorites, and manage your property alerts.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                    <h3 className="text-gray-500 text-sm uppercase mb-1">Available Properties</h3>
                    <p className="text-3xl font-bold">{totalProperties}</p>
                    <p className="text-gray-600 mt-2 text-sm">Properties to explore</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm uppercase mb-1">Saved Properties</h3>
                    <p className="text-3xl font-bold">{savedProperties}</p>
                    <p className="text-gray-600 mt-2 text-sm">Your favorite listings</p>
                </div>

                {/* <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <h3 className="text-gray-500 text-sm uppercase mb-1">Property Alerts</h3>
                    <p className="text-3xl font-bold">{propertyAlerts}</p>
                    <p className="text-gray-600 mt-2 text-sm">Active notifications</p>
                </div> */}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-medium mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <a
                        href="/user/property-alerts"
                        className="bg-purple-100 hover:bg-purple-200 p-4 rounded-lg text-center transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 mx-auto mb-2 text-purple-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                            />
                        </svg>
                        <span className="text-purple-800 font-medium">Property Alerts</span>
                    </a>

                    <a
                        href="/user/buy-property"
                        className="bg-blue-100 hover:bg-blue-200 p-4 rounded-lg text-center transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 mx-auto mb-2 text-blue-600"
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
                        <span className="text-blue-800 font-medium">Buy Property</span>
                    </a>

                    <a
                        href="/user/rent-property"
                        className="bg-green-100 hover:bg-green-200 p-4 rounded-lg text-center transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 mx-auto mb-2 text-green-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <span className="text-green-800 font-medium">Rent Property</span>
                    </a>

                    <a
                        href="/user/saved-properties"
                        className="bg-yellow-100 hover:bg-yellow-200 p-4 rounded-lg text-center transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 mx-auto mb-2 text-yellow-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                            />
                        </svg>
                        <span className="text-yellow-800 font-medium">Saved Properties</span>
                    </a>
                </div>
            </div>
        </div>
    )
}

