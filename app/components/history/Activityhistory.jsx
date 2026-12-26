"use client";

import { useEffect, useState } from "react";
import { History, CalendarDays, LoaderCircle } from "lucide-react";
import ActivityCard from "./Activitycard";

export default function ActivityHistory() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchLogs = async () => {
        try {
            const response = await fetch(
                "http://localhost:5001/api/logs/all",
                {
                    credentials: "include",
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch logs");
            }

            setLogs(data.data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, []);

    // Group activities date-wise

    const groupedLogs = [...logs]
        .sort(
            (a, b) =>
                new Date(b.created_at) - new Date(a.created_at)
        )
        .reduce((groups, log) => {
            const date = new Date(log.created_at).toLocaleDateString(
                "en-IN",
                {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "Asia/Kolkata",
                }
            );

            if (!groups[date]) {
                groups[date] = [];
            }

            groups[date].push(log);

            return groups;
        }, {});

    return (
        <section className="min-h-screen bg-neutral-50 px-5 py-10">

            <div className="mx-auto max-w-3xl">

                {/* Heading */}

                <div className="mb-6 flex items-center gap-4">

                    <div className="rounded-xl bg-neutral-900 p-3 text-white">
                        <History size={22} />
                    </div>

                    <div className="flex-1">
                        <h1 className="text-xl font-semibold tracking-tight">
                            Activity history
                        </h1>

                        <p className="mt-1 text-xs text-neutral-500">
                            Track changes across your workspace.
                        </p>
                    </div>

                    <span className="rounded-lg border border-neutral-200 px-3 py-2 text-xs">
                        {logs.length} activities
                    </span>

                </div>

                {/* Loading */}

                {loading && (
                    <div className="flex justify-center py-10">
                        <LoaderCircle
                            size={24}
                            className="animate-spin text-neutral-500"
                        />
                    </div>
                )}

                {/* Error */}

                {error && (
                    <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Empty state */}

                {!loading && !error && logs.length === 0 && (
                    <p className="py-10 text-center text-sm text-neutral-500">
                        No activity history found.
                    </p>
                )}

                {/* Date-wise activity history */}

                <div className="space-y-8">

                    {Object.entries(groupedLogs).map(([date, activities]) => (
                        <div key={date}>

                            <div className="mb-3 flex items-center gap-2">

                                <CalendarDays
                                    size={16}
                                    className="text-neutral-500"
                                />

                                <h2 className="flex-1 text-sm font-medium">
                                    {date}
                                </h2>

                                <span className="text-xs text-neutral-400">
                                    {activities.length} activities
                                </span>

                            </div>

                            <div className="space-y-3">

                                {activities.map((log) => (
                                    <ActivityCard
                                        key={log.log_id}
                                        log={log}
                                    />
                                ))}

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}