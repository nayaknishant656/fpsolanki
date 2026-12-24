"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
    Layers,
    LoaderCircle,
} from "lucide-react";

export default function Login() {
    const router = useRouter();

    const [gmail, setGmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    // Regex Validation

    const gmailRegex = /^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*@gmail\.com$/i;

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

    // Form Validation

    const validateForm = () => {
        const newErrors = {};

        if (!gmail.trim()) {
            newErrors.gmail = "Gmail address is required.";
        } else if (!gmailRegex.test(gmail.trim())) {
            newErrors.gmail = "Enter a valid Gmail address.";
        }

        if (!password) {
            newErrors.password = "Password is required.";
        } else if (!passwordRegex.test(password)) {
            newErrors.password =
                "Password must contain at least 8 characters, uppercase, lowercase, number and special character, with no spaces.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Authentication API

    const handleSubmit = async (e) => {
        e.preventDefault();

        setApiError("");

        if (!validateForm() || loading) return;

        setLoading(true);

        try {
            const response = await fetch(
                "/api/auth/check",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    credentials: "include",

                    body: JSON.stringify({
                        gmail: gmail.trim().toLowerCase(),
                        password: password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || data.success === false) {
                setApiError(
                    data.message || "Invalid Gmail or password."
                );

                return;
            }

            // Redirect after successful authentication

            router.push("/dashboard");

        } catch (error) {
            setApiError(
                "Unable to sign in. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-[85vh] flex-col items-center justify-center bg-neutral-50 px-6 py-12">

            <div className="w-full max-w-[400px] rounded-2xl border border-neutral-200 bg-white p-8">

                {/* Heading */}

                <div className="mb-8 flex flex-col items-center text-center">

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-900 text-white">
                        <Layers size={24} strokeWidth={1.5} />
                    </div>

                    <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
                        Welcome back.
                    </h1>

                    <p className="mt-2 text-sm text-neutral-500">
                        Sign in to manage your workspace.
                    </p>

                </div>

                {/* Login Form */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                >

                    {/* Gmail Input */}

                    <div className="space-y-2">

                        <label
                            htmlFor="gmail"
                            className="text-sm font-medium text-neutral-800"
                        >
                            Gmail address
                        </label>

                        <div
                            className={`flex items-center gap-3 rounded-lg border px-3 focus-within:border-neutral-500 ${errors.gmail
                                ? "border-red-400"
                                : "border-neutral-200"
                                }`}
                        >

                            <Mail size={18} className="text-neutral-400" />

                            <input
                                id="gmail"
                                name="gmail"
                                type="email"
                                placeholder="you@gmail.com"
                                value={gmail}
                                autoComplete="email"
                                aria-invalid={!!errors.gmail}
                                aria-describedby={errors.gmail ? "gmail-error" : undefined}
                                onChange={(e) => {
                                    setGmail(e.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        gmail: "",
                                    }));
                                    setApiError("");
                                }}
                                className="w-full bg-transparent py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                            />

                        </div>

                        {errors.gmail && (
                            <p id="gmail-error" className="text-xs text-red-500">
                                {errors.gmail}
                            </p>
                        )}

                    </div>

                    {/* Password Input */}

                    <div className="space-y-2">

                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-neutral-800"
                        >
                            Password
                        </label>

                        <div
                            className={`flex items-center gap-3 rounded-lg border px-3 focus-within:border-neutral-500 ${errors.password
                                ? "border-red-400"
                                : "border-neutral-200"
                                }`}
                        >

                            <Lock size={18} className="text-neutral-400" />

                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                autoComplete="current-password"
                                aria-invalid={!!errors.password}
                                aria-describedby={errors.password ? "password-error" : undefined}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        password: "",
                                    }));
                                    setApiError("");
                                }}
                                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                            />

                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-neutral-400 hover:text-neutral-900"
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>

                        </div>

                        {errors.password && (
                            <p id="password-error" className="text-xs leading-relaxed text-red-500">
                                {errors.password}
                            </p>
                        )}

                    </div>

                    {/* Backend Error */}

                    {apiError && (
                        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3">
                            <p className="text-xs text-red-600">
                                {apiError}
                            </p>
                        </div>
                    )}

                    {/* Login Button */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                                Signing in...
                            </>
                        ) : (
                            <>
                                Sign in
                                <ArrowRight size={16} />
                            </>
                        )}

                    </button>

                </form>

                {/* Back to Home */}

                <div className="mt-6 border-t border-neutral-100 pt-5">

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 text-sm text-neutral-500 hover:text-neutral-900"
                    >
                        <ArrowLeft size={14} />
                        Back to home
                    </Link>

                </div>

            </div>

            <p className="mt-6 text-xs text-neutral-400">
                Simple. Organized. Productive.
            </p>

        </main>
    );
}