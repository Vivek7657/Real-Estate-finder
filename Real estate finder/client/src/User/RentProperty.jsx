"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import PropertyImageGallery from "../components/PropertyImageGallery"

export default function RentProperty() {
    const [properties, setProperties] = useState([])
    const [loading, setLoading] = useState(true)
    const [savedProperties, setSavedProperties] = useState(new Set())
    const [showMessageModal, setShowMessageModal] = useState(false)
    const [selectedAgent, setSelectedAgent] = useState(null)
    const [message, setMessage] = useState("")

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                setLoading(true)
                const res = await axios.get("/property/getpropbytype/For Rent")
                setProperties(res.data.data)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching properties:", error)
                setLoading(false)
            }
        }

        const fetchSavedProperties = async () => {
            try {
                const userId = localStorage.getItem("id")
                const res = await axios.get(`/saved-property/user/${userId}`)
                const savedIds = new Set(res.data.data.map(property => property._id))
                setSavedProperties(savedIds)
            } catch (error) {
                console.error("Error fetching saved properties:", error)
            }
        }

        fetchProperties()
        fetchSavedProperties()
    }, [])

    const handleSaveProperty = async (propertyId) => {
        try {
            const userId = localStorage.getItem("id")
            await axios.post("/saved-property/save", {
                userId,
                propertyId
            })
            setSavedProperties(prev => new Set([...prev, propertyId]))
        } catch (error) {
            console.error("Error saving property:", error)
        }
    }

    const handleUnsaveProperty = async (propertyId) => {
        try {
            const userId = localStorage.getItem("id")
            await axios.delete(`/saved-property/unsave/${propertyId}`, {
                data: { userId }
            })
            setSavedProperties(prev => {
                const newSet = new Set(prev)
                newSet.delete(propertyId)
                return newSet
            })
        } catch (error) {
            console.error("Error unsaving property:", error)
        }
    }

    const handleSendMessage = async (agentId) => {
        setSelectedAgent(agentId)
        setShowMessageModal(true)
    }

    const sendMessage = async () => {
        try {
            const senderId = localStorage.getItem("id")
            await axios.post("/message/send", {
                senderId,
                receiverId: selectedAgent,
                message
            })
            setShowMessageModal(false)
            setMessage("")
            alert("Message sent successfully!")
        } catch (error) {
            console.error("Error sending message:", error)
            alert("Failed to send message. Please try again.")
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        )
    }

    return (
        <div className="p-4">
            <h2 className="text-2xl font-semibold mb-4">Properties For Rent</h2>

            {properties?.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>No properties available for rent at the moment. Check back later for new listings.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {properties?.map((property) => (
                        <div key={property._id} className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="relative">
                                <PropertyImageGallery images={property.imageURL ? [property.imageURL] : []} />
                                <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded text-sm">
                                    ₹ {property.basePrice?.toLocaleString()}
                                </div>
                            </div>

                            <div className="p-4">
                                <h3 className="text-xl font-medium mb-2">{property.title}</h3>
                                <p className="text-gray-600 mb-4">{property.description}</p>

                                <div className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
                                    <div className="flex items-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 mr-1"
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
                                        <span>{property.categoryId?.name || "N/A"}</span>
                                    </div>

                                    <div className="flex items-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 mr-1"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                        <span>{property.areaId?.name || "N/A"}</span>
                                    </div>
                                </div>

                                <div className="mt-4 flex space-x-2">
                                    <button 
                                        onClick={() => handleSendMessage(property.userId._id)}
                                        className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm flex-1"
                                    >
                                        Contact Agent
                                    </button>
                                    {savedProperties.has(property._id) ? (
                                        <button 
                                            onClick={() => handleUnsaveProperty(property._id)}
                                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded text-sm flex-1"
                                        >
                                            Unsave Property
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleSaveProperty(property._id)}
                                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded text-sm flex-1"
                                        >
                                            Save Property
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Message Modal */}
            {showMessageModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
                        <h3 className="text-xl font-semibold mb-4">Send Message to Agent</h3>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type your message here..."
                            className="w-full p-2 border rounded mb-4"
                            rows="4"
                        />
                        <div className="flex justify-end space-x-2">
                            <button
                                onClick={() => {
                                    setShowMessageModal(false)
                                    setMessage("")
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={sendMessage}
                                className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
} 