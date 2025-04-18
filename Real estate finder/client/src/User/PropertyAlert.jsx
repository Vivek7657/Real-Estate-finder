"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import PropertyImageGallery from "../components/PropertyImageGallery"

export default function PropertyAlert() {
    const [properties, setProperties] = useState([])
    const [loading, setLoading] = useState(true)
    const [savedProperties, setSavedProperties] = useState(new Set())

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                setLoading(true)
                const res = await axios.get("/property/getprop")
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

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        )
    }

    return (
        <div className="p-4">
            <h2 className="text-2xl font-semibold mb-4">Available Properties</h2>

            {properties?.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>No properties available at the moment. Check back later for new listings.</p>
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
                                <h3 className="text-lg font-semibold mb-2">{property.title}</h3>
                                <p className="text-gray-600 mb-2">{property.address}</p>

                                <div className="flex justify-between text-sm text-gray-500 mb-3">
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
                                        <span>{property.bedrooms} Beds</span>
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
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            />
                                        </svg>
                                        <span>{property.bathrooms} Baths</span>
                                    </div>
                                </div>

                                <div className="mt-3 text-sm text-gray-600">
                                    <p className="line-clamp-2">{property.description || "No description available."}</p>
                                </div>

                                <div className="mt-4 flex space-x-2">
                                    {/* <button className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm flex-1">
                                        Contact Agent
                                    </button> */}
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
        </div>
    )
}

