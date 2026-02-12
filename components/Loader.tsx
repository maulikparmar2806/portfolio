"use client";

import React from "react";

const Loader = () => {
    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
            <div className="relative flex items-center justify-center w-40 h-40">
                {/* Outer glowing ring */}
                <div className="absolute w-32 h-32 rounded-full border-t-2 border-l-2 border-primary animate-spin shadow-[0_0_18px_rgba(16,185,129,0.35)]"></div>

                {/* Inner pulsing circle with initial */}
                <div className="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center animate-pulse z-10 shadow-2xl">
                    <span className="text-3xl font-black text-primary tracking-tighter">MP</span>
                </div>

                {/* Orbiting dots */}
                <div className="absolute w-44 h-44 animate-[spin_3s_linear_infinite] flex items-center justify-center">
                    <div className="absolute top-0 w-2.5 h-2.5 bg-primary rounded-full blur-[0.5px]"></div>
                </div>
                <div className="absolute w-44 h-44 animate-[spin_2s_linear_infinite_reverse] flex items-center justify-center">
                    <div className="absolute bottom-0 w-2 h-2 bg-emerald-400/50 rounded-full blur-[0.5px]"></div>
                </div>
            </div>

            {/* Loading text */}
            <div className="mt-5 flex flex-col items-center">
                <span className="text-xs font-black text-text-secondary uppercase tracking-[0.45em] animate-pulse pl-[1.5em]">
                    Initialising...
                </span>
            </div>
        </div>
    );
};

export default Loader;
