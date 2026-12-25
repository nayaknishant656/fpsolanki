import Link from "next/link";

export default function Body() {
    return (
        <main className="flex flex-1 items-center justify-center bg-white">
            <section className="mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center px-6 text-center">

                <span className="mb-6 rounded-full border border-neutral-200 px-4 py-2 text-xs text-neutral-500">
                    Request & Task Management
                </span>

                <h1 className="text-5xl font-semibold tracking-tight text-neutral-900 md:text-7xl">
                    Manage your requests.
                    <br />
                    <span className="text-neutral-400">
                        Simplify your workflow.
                    </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-500">
                    Create requests, organize tasks, and manage your
                    priorities effortlessly in one simple workspace.
                </p>

                <Link
                    href="/login"
                    className="mt-8 rounded-lg bg-neutral-900 px-8 py-3 text-sm font-medium text-white transition-all hover:bg-neutral-700"
                >
                    Sign in →
                </Link>

                <p className="mt-4 text-xs text-neutral-400">
                    Simple. Organized. Productive.
                </p>

            </section>
        </main>
    );
}