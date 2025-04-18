"use client"

import { useState } from "react"

const UserNavbar = () => {
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    return (
        <nav className="bg-white shadow-md px-4 py-2 flex justify-between items-center w-full">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-purple-700">RealEstate Finder</h1>
            </div>

            <div className="flex items-center">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-semibold">
                        U
                    </div>
                    <span className="hidden md:block text-gray-700">User</span>
                </div>
            </div>
        </nav>
    )
}

export default UserNavbar

