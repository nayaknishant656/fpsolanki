import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function UserCard({ user }) {
    return (
        <Link
            href={`/users/${user.user_id}`}
            className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-400"
        >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-sm font-medium uppercase text-neutral-700">
                {user.username.slice(0, 2)}
            </div>

            <div className="min-w-0 flex-1">
                <h2 className="truncate text-sm font-semibold text-neutral-900">
                    {user.username}
                </h2>
                <p className="truncate text-xs text-neutral-500">
                    {user.email}
                </p>
                <p className="mt-1 text-xs text-neutral-400">
                    User ID: #{user.user_id}
                </p>
            </div>
            <ChevronRight size={18} className="text-neutral-400" />
        </Link>
    );
}