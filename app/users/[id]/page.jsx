"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function UserRequests() {
    const { id } = useParams();

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:5001/api/users/${id}`
                );

                const result = await response.json();

                if (response.ok && result.success) {
                    setRequests(result.data);
                } else {
                    setError(result.message || "Failed to fetch requests");
                }
            } catch (error) {
                setError("Failed to fetch requests");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchRequests();
    }, [id]);

    if (loading) return <p className="p-6">Loading...</p>;

    if (error) return <p className="p-6 text-red-500">{error}</p>;

    return (
        <div className="max-w-5xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-2">
                User Requests
            </h1>

            <p className="text-gray-500 mb-6">
                User ID: {id} | Total Requests: {requests.length}
            </p>

            {requests.length === 0 && (
                <p>No requests found.</p>
            )}

            <div className="grid gap-4">
                {requests.map((request) => (
                    <div
                        key={request.id}
                        className="border border-gray-200 rounded-lg p-5"
                    >
                        <div className="flex justify-between items-center gap-4">
                            <h2 className="text-lg font-semibold">
                                {request.title}
                            </h2>

                            <span
                                className={`px-3 py-1 rounded-full text-xs capitalize ${request.priority === "high"
                                        ? "bg-red-100 text-red-700"
                                        : request.priority === "medium"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-green-100 text-green-700"
                                    }`}
                            >
                                {request.priority}
                            </span>
                        </div>

                        <p className="text-gray-600 mt-3">
                            {request.details}
                        </p>

                        <div className="flex justify-between mt-4 text-sm text-gray-400">
                            <span>Request #{request.id}</span>

                            <span>
                                {new Date(request.created_at).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}