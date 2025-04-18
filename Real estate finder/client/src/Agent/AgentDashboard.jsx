"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function AgentDashboard() {
    const [propertyCount, setPropertyCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [userData, setUserData] = useState(null)
    const [messages, setMessages] = useState([])

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true)
                const userId = localStorage.getItem("id")

                // Fetch user properties
                const propertiesRes = await axios.get(`/property/getpropbyuserid/${userId}`)
                setPropertyCount(propertiesRes.data.data?.length || 0)

                // Fetch user data
                const userRes = await axios.get(`/user/${userId}`)
                setUserData(userRes.data.data)

                // Fetch messages
                const messagesRes = await axios.get(`/message/agent/${userId}`)
                setMessages(messagesRes.data.data)

                setLoading(false)
            } catch (error) {
                console.error("Error fetching dashboard data:", error)
                setLoading(false)
            }
        }

        fetchDashboardData()
    }, [])

    const markMessageAsRead = async (messageId) => {
        try {
            await axios.put(`/message/read/${messageId}`)
            setMessages(messages.map(msg => 
                msg._id === messageId ? { ...msg, isRead: true } : msg
            ))
        } catch (error) {
            console.error("Error marking message as read:", error)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
            </div>
        )
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-6">Agent Dashboard</h2>

            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-lg font-medium mb-4">Welcome back, {userData?.firstName || "Agent"}!</h3>
                <p className="text-gray-600 mb-2">
                    This is your agent dashboard where you can manage your real estate listings, track leads, and monitor your
                    performance.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <h3 className="text-gray-500 text-sm uppercase mb-1">My Properties</h3>
                    <p className="text-3xl font-bold">{propertyCount}</p>
                    <p className="text-gray-600 mt-2 text-sm">Total properties listed</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm uppercase mb-1">Active Leads</h3>
                    <p className="text-3xl font-bold">0</p>
                    <p className="text-gray-600 mt-2 text-sm">Potential buyers/renters</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                    <h3 className="text-gray-500 text-sm uppercase mb-1">Transactions</h3>
                    <p className="text-3xl font-bold">0</p>
                    <p className="text-gray-600 mt-2 text-sm">Completed transactions</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-4">
                        <Link to="/agent/addprop" className="block p-3 bg-green-100 text-green-700 rounded hover:bg-green-200">
                            Add New Property
                        </Link>
                        <Link to="/agent/viewmyprop" className="block p-3 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                            View My Properties
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Messages</h3>
                    <div className="space-y-4">
                        {messages.length === 0 ? (
                            <p className="text-gray-600">No messages yet</p>
                        ) : (
                            messages.map((message) => (
                                <div 
                                    key={message._id} 
                                    className={`p-4 rounded-lg ${message.isRead ? 'bg-gray-50' : 'bg-blue-50'}`}
                                    onClick={() => !message.isRead && markMessageAsRead(message._id)}
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{message.senderId?.name || 'Unknown User'}</p>
                                            <p className="text-sm text-gray-600">{message.senderId?.email}</p>
                                        </div>
                                        <span className="text-xs text-gray-500">
                                            {new Date(message.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="mt-2">{message.message}</p>
                                    {!message.isRead && (
                                        <span className="inline-block mt-2 text-xs text-blue-600">
                                            Click to mark as read
                                        </span>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

