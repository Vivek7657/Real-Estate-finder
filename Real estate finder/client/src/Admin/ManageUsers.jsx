"use client"

import axios from "axios"
import { useEffect, useState } from "react"

export default function ManageUsers() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get("http://localhost:3000/users")
                setUsers(res.data.data)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching users:", error)
                setLoading(false)
            }
        }

        fetchUsers()
    }, [])

    const handleDeleteUser = async (userId) => {
        try {
            await axios.delete(`http://localhost:3000/user/${userId}`)
            setUsers(users.filter(user => user._id !== userId))
        } catch (error) {
            console.error("Error deleting user:", error)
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
            <h2 className="text-2xl font-semibold mb-6">Manage Users</h2>

            {users.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-md">
                    <p>No users found.</p>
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
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Role
                                </th>
                                <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id}>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {user.firstName} {user.lastName}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {user.email}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {user.phone}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        {user.roleId?.name || 'User'}
                                    </td>
                                    <td className="px-6 py-4 border-b border-gray-200">
                                        <button
                                            onClick={() => handleDeleteUser(user._id)}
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