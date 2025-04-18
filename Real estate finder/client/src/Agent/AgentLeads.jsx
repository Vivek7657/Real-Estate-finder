"use client"

import axios from "axios"
import { useEffect, useState } from "react"

export default function AgentLeads() {
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const agentId = localStorage.getItem("id")
                const res = await axios.get(`/message/agent/${agentId}`)
                setMessages(res.data.data)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching messages:", error)
                setLoading(false)
            }
        }

        fetchMessages()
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
            <h2 className="text-2xl font-semibold mb-6">Leads & Messages</h2>

            {messages.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>No messages or leads yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {messages.map((message) => (
                        <div 
                            key={message._id} 
                            className={`bg-white p-4 rounded-lg shadow ${!message.isRead ? 'border-l-4 border-blue-500' : ''}`}
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold">
                                        {message.senderId?.firstName} {message.senderId?.lastName}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{message.senderId?.email}</p>
                                </div>
                                <div className="text-sm text-gray-500">
                                    {new Date(message.createdAt).toLocaleString()}
                                </div>
                            </div>
                            <p className="mt-2 text-gray-700">{message.message}</p>
                            {!message.isRead && (
                                <button
                                    onClick={() => markMessageAsRead(message._id)}
                                    className="mt-2 text-sm text-blue-600 hover:text-blue-800"
                                >
                                    Mark as Read
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
} 