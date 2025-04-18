"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import BuyProperty from "./BuyProperty"
import RentProperty from "./RentProperty"
import SavedProperties from "./SavedProperties"
import UserMessages from "./UserMessages"
import UserSidebar from "./UserSidebar"

export default function UserPage() {
    const router = useRouter()
    const [activeMenu, setActiveMenu] = useState("dashboard")

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            router.push("/login")
        }
    }, [router])

    const renderContent = () => {
        switch (activeMenu) {
            case "buy":
                return <BuyProperty />
            case "rent":
                return <RentProperty />
            case "saved":
                return <SavedProperties />
            case "messages":
                return <UserMessages />
            default:
                return <BuyProperty />
        }
    }

    return (
        <div className="flex h-screen bg-gray-100">
            <UserSidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
            <main className="flex-1 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    )
} 