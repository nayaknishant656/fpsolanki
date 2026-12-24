"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();

    const navigation = [
        { name: "Home", href: "/" },
        { name: "Form", href: "/form" },
        { name: "List Users", href: "/listuser" },
        { name: "User", href: "/user" },
        { name: "Login", href: "/login" },
    ];

    return (
        <header className="w-full border-b border-gray-200 bg-white">
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                <Link href="/" className="text-xl font-bold text-black">
                    FPSolanki
                </Link>

                <div className="flex items-center gap-6">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`text-sm font-medium transition-colors ${pathname === item.href
                                    ? "text-blue-600"
                                    : "text-gray-600 hover:text-black"
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

            </nav>
        </header>
    );
}