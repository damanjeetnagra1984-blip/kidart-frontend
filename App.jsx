import { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [cleanedImage, setCleanedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const proxyBase = import.meta.env.VITE_PROXY_URL || "http://localhost:4000";

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setCleanedImage(null);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please upload an image first!");
      return;
    }

    setLoading(true);
    setError("");

    const form = new FormData();
    // backend expects field name 'image_file'
    form.append("image_file", file);

    try {
      const res = await fetch(`${proxyBase}/api/clean`, {
        method: "POST",
        body: form,
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || `Server error: ${res.status}`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setCleanedImage(url);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while cleaning the image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Inter, system-ui, -apple-system, Roboto, Helvetica, Arial",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "1rem" }}>
        🎨 KidArt — Turn Drawings into Personalized Gifts
      </h1>

      <div
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(17,24,39,0.06)",
          maxWidth: "680px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginBottom: "1rem" }}
        />

        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button
            onClick={handleUpload}
            disabled={loading}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "0.75rem 1.25rem",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            {loading ? "Cleaning..." : "Clean Up Drawing"}
          </button>

          <button
            onClick={() => {
              setFile(null);
              setCleanedImage(null);
              setError("");
            }}
            style={{
              backgroundColor: "#e5e7eb",
              color: "#111827",
              border: "none",
              padding: "0.75rem 1.25rem",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Reset
          </button>
        </div>

        {error && (
          <p style={{ color: "crimson", marginTop: "1rem" }}>
            ⚠️ {error}
          </p>
        )}

        {cleanedImage && (
          <>
            <h2 style={{ marginTop: "1.75rem", fontSize: "1.25rem" }}>
              Preview on T-shirt
            </h2>
            <div
              style={{
                position: "relative",
                width: "360px",
                height: "360px",
                margin: "1rem auto",
              }}
            >
              <img
                src="/tshirt-mockup.svg"
                alt="T-shirt mockup"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
              <img
                src={cleanedImage}
                alt="Cleaned Drawing"
                style={{
                  position: "absolute",
                  top: "38%",
                  left: "50%",
                  transform: "translate(-50%, -38%)",
                  maxWidth: "170px",
                  maxHeight: "170px",
                  pointerEvents: "none",
                }}
              />
            </div>

            <a
              href={cleanedImage}
              download="cleaned-drawing.png"
              style={{
                backgroundColor: "#16a34a",
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Download Cleaned Image
            </a>
          </>
        )}
      </div>

      <footer style={{ marginTop: "2.5rem", color: "#6b7280" }}>
        © {new Date().getFullYear()} KidArt — Prototype
      </footer>
    </div>
  );
}
