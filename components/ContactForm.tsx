"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        toast.success("Thank you for reaching out. I'll be in touch soon.", {
            style: {
                borderRadius: '10px',
                background: '#262626',
                color: '#fff',
                border: '1px solid #353535',
            },
            iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
            },
        });

        setIsSubmitting(false);
        (e.target as HTMLFormElement).reset();
    };

    return (
        <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-2xl border border-border space-y-6 overflow-hidden">
            <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Full Name</label>
                        <input
                            required
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 focus:ring-1 focus:ring-primary/50"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Email Address</label>
                        <input
                            required
                            type="email"
                            placeholder="john@example.com"
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 focus:ring-1 focus:ring-primary/50"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Subject</label>
                    <input
                        required
                        type="text"
                        placeholder="Project Inquiry"
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 focus:ring-1 focus:ring-primary/50"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Message</label>
                    <textarea
                        required
                        rows={4}
                        placeholder="Tell me about your project..."
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 focus:ring-1 focus:ring-primary/50 resize-none"
                    ></textarea>
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group relative py-4 bg-primary hover:bg-emerald-600 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden shadow-lg hover:shadow-primary/20"
                >
                    <span className={`flex items-center gap-3 transition-all duration-300 ${isSubmitting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                        <svg
                            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </span>

                    {isSubmitting && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    )}
                </button>
            </div>
        </form>
    );
}
