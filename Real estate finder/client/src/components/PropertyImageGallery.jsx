"use client"

import { useState } from "react"

export default function PropertyImageGallery({ images = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0)

    // If no images provided, show a placeholder
    if (!images || images.length === 0) {
        return <div className="h-56 bg-gray-200 flex items-center justify-center text-gray-500">No images available</div>
    }

    // If only one image, just show it without navigation
    if (images.length === 1) {
        return (
            <div className="h-56 bg-gray-200">
                <img src={images[0] || "/placeholder.svg"} alt="Property" className="w-full h-full object-cover" />
            </div>
        )
    }

    // For multiple images, show navigation
    const nextImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
    }

    const prevImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
    }

    return (
        <div className="relative h-56 bg-gray-200">
            <img
                src={images[currentIndex] || "/placeholder.svg"}
                alt={`Property image ${currentIndex + 1}`}
                className="w-full h-full object-cover"
            />

            {/* Navigation buttons */}
            <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full"
                aria-label="Previous image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path
                        fillRule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full"
                aria-label="Next image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {/* Image counter */}
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                {currentIndex + 1} / {images.length}
            </div>
        </div>
    )
}

