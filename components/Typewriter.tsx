"use client";

import React, { useState, useEffect } from 'react';
import { useLoaderReady } from '@/hooks/useLoaderReady';

interface TextSegment {
    text: string;
    className?: string;
}

interface TypewriterProps {
    segments: TextSegment[];
    speed?: number;
    delay?: number;
    className?: string;
}

const Typewriter: React.FC<TypewriterProps> = ({
    segments,
    speed = 40,
    delay = 500,
    className = ""
}) => {
    const [displayedSegments, setDisplayedSegments] = useState<TextSegment[]>(
        segments.map(s => ({ ...s, text: "" }))
    );
    const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
    const [isStarted, setIsStarted] = useState(false);
    const loaderReady = useLoaderReady();

    useEffect(() => {
        if (!loaderReady) return;
        const startTimeout = setTimeout(() => {
            setIsStarted(true);
        }, delay);
        return () => clearTimeout(startTimeout);
    }, [delay, loaderReady]);

    useEffect(() => {
        if (!isStarted || currentSegmentIndex >= segments.length) return;

        const currentSegment = segments[currentSegmentIndex];
        const currentDisplayedText = displayedSegments[currentSegmentIndex].text;

        if (currentDisplayedText.length < currentSegment.text.length) {
            const timeout = setTimeout(() => {
                const nextText = currentSegment.text.slice(0, currentDisplayedText.length + 1);
                setDisplayedSegments(prev => {
                    const newSegments = [...prev];
                    newSegments[currentSegmentIndex] = { ...newSegments[currentSegmentIndex], text: nextText };
                    return newSegments;
                });
            }, speed);
            return () => clearTimeout(timeout);
        }

        const advanceTimeout = setTimeout(() => setCurrentSegmentIndex(prev => prev + 1), speed);
        return () => clearTimeout(advanceTimeout);
    }, [displayedSegments, segments, speed, isStarted, currentSegmentIndex]);

    return (
        <div className={`grid ${className}`}>
            {/* The static invisible text that reserves space */}
            <div className="col-start-1 row-start-1 invisible overflow-visible whitespace-pre-wrap pointer-events-none" aria-hidden="true">
                {segments.map((segment, i) => (
                    <span key={i} className={segment.className}>
                        {segment.text}
                    </span>
                ))}
            </div>

            {/* The actual animating typewriter */}
            <div className="col-start-1 row-start-1">
                {displayedSegments.map((segment, i) => (
                    <span key={i} className={segment.className}>
                        {segment.text}
                    </span>
                ))}
                <span className="animate-pulse border-r-2 border-primary ml-1 h-[0.8em] inline-block align-middle" aria-hidden="true"></span>
            </div>
        </div>
    );
};

export default Typewriter;
