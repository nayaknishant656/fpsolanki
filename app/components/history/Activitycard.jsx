import { UserRound, FileText } from "lucide-react";

export default function ActivityCard({ log }) {
    const oldData = log.old_data || {};
    const newData = log.new_data || {};

    const fields = [
        ...new Set([
            ...Object.keys(oldData),
            ...Object.keys(newData),
        ]),
    ];

    const changes = fields.filter(
        (key) =>
            key !== "password" &&
            JSON.stringify(oldData[key]) !== JSON.stringify(newData[key])
    );

    const formatValue = (value) => {
        if (value === null || value === undefined) return "—";

        return typeof value === "object"
            ? JSON.stringify(value)
            : String(value);
    };

    return (
        <div className="rounded-xl border border-neutral-200 bg-white p-4">

            {/* Activity heading */}

            <div className="flex items-center gap-3">

                <div className="rounded-full bg-neutral-100 p-3">
                    {log.table_name === "users" ? (
                        <UserRound size={18} />
                    ) : (
                        <FileText size={18} />
                    )}
                </div>

                <div className="flex-1">
                    <h2 className="text-sm font-semibold">
                        {log.username || "Unknown user"}
                    </h2>

                    <p className="text-xs capitalize text-neutral-500">
                        {log.table_name} · Record #{log.record_id}
                        {" · "}User #{log.user_id}
                    </p>
                </div>

                <span className="rounded-md border border-neutral-200 px-2 py-1 text-xs font-medium">
                    {log.action}
                </span>

            </div>

            {/* Changed fields */}

            <div className="mt-4 space-y-3 border-t border-neutral-100 pt-4">

                {changes.length === 0 && (
                    <p className="text-sm text-neutral-500">
                        No field changes detected.
                    </p>
                )}

                {changes.map((field) => (
                    <div key={field}>

                        <p className="mb-2 text-xs text-neutral-500">
                            Modified field: {field}
                        </p>

                        <div className="grid grid-cols-2 gap-2">

                            <div className="rounded-lg bg-red-50 p-3">
                                <p className="text-xs text-red-600">
                                    Previous value
                                </p>

                                <p className="mt-1 break-all text-sm text-red-700">
                                    {formatValue(oldData[field])}
                                </p>
                            </div>

                            <div className="rounded-lg bg-green-50 p-3">
                                <p className="text-xs text-green-600">
                                    Updated value
                                </p>

                                <p className="mt-1 break-all text-sm text-green-700">
                                    {formatValue(newData[field])}
                                </p>
                            </div>

                        </div>
                    </div>
                ))}

            </div>

            {/* Activity metadata */}

            <div className="mt-4 flex justify-between gap-2 text-xs text-neutral-400">

                <span>
                    Log #{log.log_id} ·{" "}
                    {log.changed_by
                        ? `Changed by #${log.changed_by}`
                        : "Actor not recorded"}
                </span>

                <span>
                    {new Date(log.created_at).toLocaleTimeString("en-IN", {
                        timeZone: "Asia/Kolkata",
                    })}
                </span>

            </div>

        </div>
    );
}