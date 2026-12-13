// Phase 1 placeholder. The real home page is built in Phase 4 (#4).
export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        margin: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        background: "#2C0734",
        color: "#F4E8F5",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ margin: 0, color: "#FFFFFF" }}>Rui Rodrigues</h1>
      <p style={{ margin: 0, color: "#D975DB" }}>QA Analyst · Porto, Portugal</p>
      <p style={{ margin: 0 }}>Portfolio loading… PRESS START soon.</p>
    </main>
  );
}
