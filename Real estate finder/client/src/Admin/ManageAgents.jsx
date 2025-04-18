"use client"

import axios from "axios"
import { useEffect, useState } from "react"

export default function ManageAgents() {
    const [agents, setAgents] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchAgents = async () => {
            try {
                const res = await axios.get("http://localhost:3000/user/getallagents")
                console.log('Agents response:', res.data)
                setAgents(res.data.data)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching agents:", error)
                setLoading(false)
            }
        }

        fetchAgents()
    }, [])

    const handleDeleteAgent = async (agentId) => {
        try {
            await axios.delete(`http://localhost:3000/user/deleteagent/${agentId}`)
            setAgents(agents.filter(agent => agent._id !== agentId))
        } catch (error) {
            console.error("Error deleting agent:", error)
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
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-6">Manage Agents</h2>

            {agents.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>No agents found.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Name
                                </th>
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Email
                                </th>
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Phone
                                </th>
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Properties
                                </th>
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {agents.map((agent) => (
                                <tr key={agent._id}>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {agent.firstName} {agent.lastName}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {agent.email}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {agent.phone}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {agent.properties?.length || 0} Properties
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        <button
                                            onClick={() => handleDeleteAgent(agent._id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
} 