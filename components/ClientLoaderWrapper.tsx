"use client";

import { useState, useEffect } from "react";
import Loader from "./Loader";

export default function ClientLoaderWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate a brief minimum loading time for a premium feel
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <Loader />;
    }

    return <>{children}</>;
}
