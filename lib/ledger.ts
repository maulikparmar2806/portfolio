export type LedgerCategory = "Backend" | "System Design" | "DevOps" | "R&D";

export interface LedgerEntry {
    slug: string;
    title: string;
    summary: string;
    category: LedgerCategory;
    date: string;
    problem: string;
    context: string;
    approach: string;
    learnings: string[];
    tradeoffs: string[];
    conclusion: string;
}

export const ledgerEntries: LedgerEntry[] = [
    {
        slug: "optimizing-fastapi-concurrency",
        title: "Optimizing Concurrency in FastAPI Production Environments",
        summary: "A deep dive into worker configurations, async vs sync performance, and Gunicorn/Uvicorn fine-tuning.",
        category: "Backend",
        date: "2024-01-20",
        problem: "How to handle high-throughput I/O bound requests without bottlenecking CPU resources?",
        context: "During a scale-up of a FinTech microservice, we observed significant latency spikes when concurrent requests exceeded 500/sec.",
        approach: "Implemented a hybrid worker model using Gunicorn with Uvicorn workers, and profiled the difference between 'def' and 'async def' routes for database I/O.",
        learnings: [
            "Worker-to-core ratio is critical: (2 x cores) + 1 is a starting point, but needs tuning for memory-heavy apps.",
            "Database connection pooling must be async-aware to avoid pool exhaustion.",
            "Uvicorn's --proxy-headers is essential for correct logging behind Nginx."
        ],
        tradeoffs: [
            "Higher memory footprint per worker vs higher context-switching overhead.",
            "Simplicity of sync code vs the performance of async/await."
        ],
        conclusion: "FastAPI is extremely capable but requires careful orchestration of the underlying ASGI server to reach its theoretical performance limits."
    },
    {
        slug: "distributed-tracing-microservices",
        title: "Implementing Distributed Tracing across Spring Boot and Django",
        summary: "Lessons learned from integrating OpenTelemetry for cross-language request tracking.",
        category: "System Design",
        date: "2023-11-15",
        problem: "Debugging latency in a polyglot microservice environment with no clear request-id propagation.",
        context: "A multi-step checkout process was taking >2s, but logs in individual services (Python/Java) didn't show the bottleneck.",
        approach: "Standardized on W3C Trace Context using OpenTelemetry. Integrated Jeager for visualization and utilized a common middleware for all internal services.",
        learnings: [
            "Context propagation is the hardest part when dealing with legacy headers.",
            "Sampling rates must be tuned to avoid overwhelming the tracing backend in production.",
            "Span baggage can be powerful but dangerous for payload size."
        ],
        tradeoffs: [
            "Observability overhead vs debugging speed.",
            "Infrastructure cost of storing trace data."
        ],
        conclusion: "Standardized tracing is no longer optional for systems with more than three microservices."
    }
];
