"use client"

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [statistics, setStatistics] = useState({
        totalUsers: 0,
        totalAgents: 0,
        totalProperties: 0,
        totalListings: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch all data in parallel
                const [usersRes, agentsRes, propertiesRes] = await Promise.all([
                    axios.get('http://localhost:3000/users'),
                    axios.get('http://localhost:3000/user/getallagents'),
                    axios.get('http://localhost:3000/property/getprop')
                ]);

                // Calculate totals
                const totalUsers = usersRes.data.data.length;
                const totalAgents = agentsRes.data.data.length;
                const totalProperties = propertiesRes.data.data.length;
                
                // Calculate listings (properties for rent + for sale)
                const totalListings = totalProperties;

                setStatistics({
                    totalUsers,
                    totalAgents,
                    totalProperties,
                    totalListings
                });
            } catch (err) {
                console.error('Error fetching statistics:', err);
                setError('Failed to load statistics. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchStatistics();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="text-red-500">{error}</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Total Users */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="bg-blue-100 p-3 rounded-full mr-4">
                            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-gray-500 text-sm">Total Users</h2>
                            <p className="text-2xl font-bold">{statistics.totalUsers}</p>
                        </div>
                    </div>
                </div>

                {/* Total Agents */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="bg-green-100 p-3 rounded-full mr-4">
                            <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-gray-500 text-sm">Total Agents</h2>
                            <p className="text-2xl font-bold">{statistics.totalAgents}</p>
                        </div>
                    </div>
                </div>

                {/* Total Properties */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="bg-purple-100 p-3 rounded-full mr-4">
                            <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-gray-500 text-sm">Total Properties</h2>
                            <p className="text-2xl font-bold">{statistics.totalProperties}</p>
                        </div>
                    </div>
                </div>

                {/* Total Listings */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="bg-yellow-100 p-3 rounded-full mr-4">
                            <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-gray-500 text-sm">Total Listings</h2>
                            <p className="text-2xl font-bold">{statistics.totalListings}</p>
                        </div>
                    </div>
                </div>
            </div>
            <br></br>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-4">
                        <Link to="/admin/manage-users" className="block p-3 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                            Manage Users
                        </Link>
                        <Link to="/admin/manage-properties" className="block p-3 bg-green-100 text-green-700 rounded hover:bg-green-200">
                            Manage Properties
                        </Link>
                        <Link to="/admin/manage-agents" className="block p-3 bg-purple-100 text-purple-700 rounded hover:bg-purple-200">
                            Manage Agents
                        </Link>
                    </div>
                </div>

                {/* <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        <p className="text-gray-600">No recent activity</p>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default AdminDashboard; 