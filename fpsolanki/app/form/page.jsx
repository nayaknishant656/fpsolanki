"use client";

import { useState } from "react";
import { FilePlus, Plus, LoaderCircle } from "lucide-react";

export default function RequestForm() {
    const [form, setForm] = useState({
        title: "",
        details: "",
        priority: "low",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [apiError, setApiError] = useState("");

    const priorities = [
        { value: "low", color: "bg-green-500" },
        { value: "medium", color: "bg-yellow-500" },
        { value: "high", color: "bg-red-500" },
    ];

    const handleChange = ({ target: { name, value } }) => {
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
        setMessage("");
        setApiError("");
    };

    const validateForm = () => {
        const errors = {};

        if (!/^.{3,100}$/.test(form.title.trim()))
            errors.title = "Title must contain 3–100 characters.";

        if (!/^[\s\S]{10,1000}$/.test(form.details.trim()))
            errors.details = "Details must contain 10–1000 characters.";

        if (!/^(low|medium|high)$/.test(form.priority))
            errors.priority = "Invalid priority.";

        setErrors(errors);

        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setApiError("");

        if (loading || !validateForm()) return;

        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/form/create",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        title: form.title.trim(),
                        details: form.details.trim(),
                        priority: form.priority,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success)
                throw new Error(data.message || "Request failed.");

            setMessage("Request created successfully.");
            setForm({ title: "", details: "", priority: "low" });

        } catch (error) {
            setApiError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-neutral-500";

    return (
        <section className="flex min-h-[85vh] items-center justify-center bg-neutral-50 p-5">
            <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-7">

                <div className="mb-6 flex items-center gap-4">
                    <div className="rounded-xl bg-neutral-900 p-3 text-white">
                        <FilePlus size={21} strokeWidth={1.5} />
                    </div>

                    <div>
                        <h1 className="text-xl font-semibold tracking-tight">
                            Create request
                        </h1>
                        <p className="mt-1 text-xs text-neutral-500">
                            Add a new request to your workspace.
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 border-t border-neutral-100 pt-6"
                    noValidate
                >
                    {/* Title */}
                    <div className="space-y-2">
                        <label htmlFor="title" className="text-sm font-medium">
                            Request title
                        </label>

                        <input
                            id="title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter request title"
                            maxLength={100}
                            className={inputClass}
                        />

                        <div className="flex justify-between text-xs">
                            <span className="text-red-500">{errors.title}</span>
                            <span className="text-neutral-400">
                                {form.title.length}/100
                            </span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="details" className="text-sm font-medium">
                            Details
                        </label>

                        <textarea
                            id="details"
                            name="details"
                            value={form.details}
                            onChange={handleChange}
                            placeholder="Describe your request..."
                            rows={4}
                            maxLength={1000}
                            className={`${inputClass} resize-none`}
                        />

                        <div className="flex justify-between text-xs">
                            <span className="text-red-500">{errors.details}</span>
                            <span className="text-neutral-400">
                                {form.details.length}/1000
                            </span>
                        </div>
                    </div>

                    {/* Priority */}
                    <fieldset className="space-y-2">
                        <legend className="text-sm font-medium">Priority</legend>

                        <div className="grid grid-cols-3 gap-2">
                            {priorities.map(({ value, color }) => (
                                <label
                                    key={value}
                                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border py-3 text-sm capitalize focus-within:ring-2 focus-within:ring-neutral-500 ${form.priority === value
                                        ? "border-neutral-900 bg-neutral-100"
                                        : "border-neutral-200 hover:bg-neutral-50"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="priority"
                                        value={value}
                                        checked={form.priority === value}
                                        onChange={handleChange}
                                        className="sr-only"
                                    />

                                    <span className={`h-2 w-2 rounded-full ${color}`} />
                                    {value}
                                </label>
                            ))}
                        </div>

                        <p className="text-xs text-red-500">{errors.priority}</p>
                    </fieldset>

                    {message && (
                        <p role="status" className="rounded-lg bg-green-50 p-3 text-xs text-green-700">
                            {message}
                        </p>
                    )}

                    {apiError && (
                        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                            {apiError}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-900 py-3 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-50"
                    >
                        {loading ? (
                            <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                            <Plus size={16} />
                        )}

                        {loading ? "Creating request..." : "Create request"}
                    </button>
                </form>

                <p className="mt-5 text-center text-xs text-neutral-400">
                    Your requests. Your workspace.
                </p>
            </div>
        </section>
    );
}