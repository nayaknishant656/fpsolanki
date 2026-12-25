"use client";

import { useEffect, useState } from "react";
import { Users, LoaderCircle } from "lucide-react";
import UserCard from "./usersCard.jsx";

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchUsers = async () => {
        try {
            const response = await fetch(
                "http://localhost:5001/api/users",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            const data = await response.json();
            const userList = Array.isArray(data) ? data : data.data;

            if (!Array.isArray(userList)) {
                throw new Error("Invalid response format");
            }

            setUsers(userList);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <section className="min-h-screen bg-neutral-50 px-5 py-10">

            <div className="mx-auto max-w-2xl">

                {/* Heading */}

                <div className="mb-6 flex items-center gap-4">

                    <div className="rounded-xl bg-neutral-900 p-3 text-white">
                        <Users size={22} />
                    </div>

                    <div className="flex-1">
                        <h1 className="text-xl font-semibold tracking-tight">
                            Users
                        </h1>

                        <p className="mt-1 text-xs text-neutral-500">
                            Manage and view workspace users.
                        </p>
                    </div>

                    <span className="rounded-lg border border-neutral-200 px-3 py-2 text-xs">
                        {users.length} users
                    </span>

                </div>

                {/* Loading */}

                {loading && (
                    <div className="flex justify-center py-10">
                        <LoaderCircle
                            className="animate-spin text-neutral-500"
                            size={24}
                        />
                    </div>
                )}

                {/* Error */}

                {error && (
                    <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Empty State */}

                {!loading && !error && users.length === 0 && (
                    <p className="py-10 text-center text-sm text-neutral-500">
                        No users found.
                    </p>
                )}

                {/* Users List */}

                <div className="space-y-3">

                    {users.map((user) => (
                        <UserCard
                            key={user.user_id}
                            user={user}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
}