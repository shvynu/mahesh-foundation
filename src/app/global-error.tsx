"use client";

/** Last-resort boundary (replaces the root layout), so it ships its own <html>. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#060f2a", color: "#fff", fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
        <div>
          <p style={{ fontSize: 96, margin: 0, color: "#e9c46a" }}>500</p>
          <h1>Something went wrong</h1>
          <button onClick={reset} style={{ padding: "12px 28px", borderRadius: 999, border: 0, background: "#e9c46a", color: "#060f2a", fontSize: 16, cursor: "pointer" }}>Try again</button>
        </div>
      </body>
    </html>
  );
}
