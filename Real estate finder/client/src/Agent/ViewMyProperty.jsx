"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import PropertyImageGallery from "../components/PropertyImageGallery"

export default function ViewMyProperty() {
    const [properties, setProperties] = useState([])
    const [loading, setLoading] = useState(true)

    const getAllMyProperties = async () => {
        try {
            setLoading(true)
            const res = await axios.get("/property/getpropbyuserid/" + localStorage.getItem("id"))
            console.log(res.data)
            setProperties(res.data.data)
            setLoading(false)
        } catch (error) {
            console.error("Error fetching properties:", error)
            setLoading(false)
        }
    }

    const handleDeleteProperty = async (propertyId) => {
        if (window.confirm('Are you sure you want to delete this property?')) {
            try {
                await axios.delete(`/property/deleteprop/${propertyId}`)
                setProperties(properties.filter(property => property._id !== propertyId))
            } catch (error) {
                console.error("Error deleting property:", error)
            }
        }
    }

    useEffect(() => {
        getAllMyProperties()
    }, [])

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="w-10 h-10 border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
            </div>
        )
    }

    return (
        <div className="p-4">
            <h2 className="text-2xl font-semibold mb-4">My Properties</h2>

            {properties?.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>
                        You haven't added any properties yet.{" "}
                        <a href="/agent/addprop" className="text-green-600 underline">
                            Add your first property
                        </a>
                        .
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {properties?.map((property) => (
                        <div key={property._id} className="bg-white rounded-lg shadow overflow-hidden">
                            {/* Image Section - Using the gallery component */}
                            <div className="relative">
                                {/* For now, we only have one image, but the component is ready for multiple */}
                                <PropertyImageGallery images={property.imageURL ? [property.imageURL] : []} />
                                <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm">
                                ₹ {property.basePrice?.toLocaleString()}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-4">
                                <h3 className="text-xl font-medium mb-2">{property.title}</h3>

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
                                                d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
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
                                    <Link to={`/agent/update-property/${property._id}`} className="flex-1">
                                        <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm w-full">
                                            Update
                                        </button>
                                    </Link>
                                    <button 
                                        onClick={() => handleDeleteProperty(property._id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm flex-1"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

