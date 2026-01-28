export default function IsolationPage() {
    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h1>Debug Page - Guaranteed Render</h1>
            <p>If you can see this, the Next.js server is working correctly.</p>
            <p>Timestamp: {new Date().toISOString()}</p>
        </div>
    );
}
