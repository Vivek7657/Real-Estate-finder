"use client"

import axios from "axios"
import { useEffect, useState } from "react"

export default function UserMessages() {
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const userId = localStorage.getItem("id")
                const res = await axios.get(`http://localhost:3000/message/user/${userId}`)
                setMessages(res.data.data)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching messages:", error)
                setLoading(false)
            }
        }

        fetchMessages()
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
            <h2 className="text-2xl font-semibold mb-6">Message History</h2>

            {messages.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>No messages sent yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {messages.map((message) => (
                        <div 
                            key={message._id} 
                            className="bg-white p-4 rounded-lg shadow"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold">
                                       To(Agent Name) :- {message.receiverId?.firstName} {message.receiverId?.lastName}
                                    </h3>
                                    <p className="text-gray-600 text-sm">Mail Address:- {message.receiverId?.email}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="text-sm text-gray-500">Message date:- 
                                         {new Date(message.createdAt).toLocaleString()}
                                    </div>
                                    <div className={`flex items-center ${message.isRead ? 'text-green-500' : 'text-gray-400'}`}>
                                        <svg 
                                            className="w-4 h-4 mr-1" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            viewBox="0 0 24 24" 
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path 
                                                strokeLinecap="round" 
                                                strokeLinejoin="round" 
                                                strokeWidth={2} 
                                                d="M5 13l4 4L19 7" 
                                            />
                                        </svg>
                                        <span className="text-xs">
                                            {message.isRead ? 'Read' : 'Unread'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-2 text-gray-700">Message:- "{message.message}"</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
} 