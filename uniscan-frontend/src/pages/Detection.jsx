import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Detection() {
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fusedImage, setFusedImage] = useState(null);

  // 🔗 Load fused image + call backend
  useEffect(() => {
    // Load fused image from Fusion page
    const img = localStorage.getItem("fusedImage");
    setFusedImage(img);

    // Call backend for detection
    fetch("http://127.0.0.1:8000/detect", {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          setResult(data);
          setLoading(false);
        }, 2000);
      })
      .catch((err) => {
        console.error("Backend error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="detect-page">
      <header className="page-header">
        <h3 className="nav-title">UNISCAN-AI</h3>
        <nav className="page-nav">
          <span>File Upload</span> → <span>Fusion</span> →{" "}
          <span>Abnormality Detection</span> → <span>Report</span>
        </nav>
      </header>

      <main className="detect-main">
        <h4 className="section-title">Abnormality Detection</h4>

        <div className="detect-card">
          <div className="detect-image-panel">
            <div className="panel-label">Fused Image</div>

            <div className="image-preview highlighted">
              {fusedImage ? (
                <img src={fusedImage} alt="Fused with highlight" />
              ) : (
                <span>Fused Image Area</span>
              )}

              {/* 🔴 Highlight overlay */}
              <div className="highlight-overlay"></div>
            </div>
          </div>

          <div className="detect-result-panel">
            <h4 className="result-title">AI Result</h4>

            {loading && <p>Analyzing medical images...</p>}

            {result && (
              <>
                <p>
                  <b>Tumor Detected:</b>{" "}
                  {result.tumor_detected ? "Yes" : "No"}
                </p>
                <p>
                  <b>Confidence Score:</b>{" "}
                  {(result.confidence * 100).toFixed(1)}%
                </p>
                <p>
                  <b>Location:</b> {result.location}
                </p>
                <p className="result-text">{result.message}</p>
              </>
            )}
          </div>
        </div>

        <button
          className="detect-next-btn"
          onClick={() => navigate("/report")}
        >
          Generate Diagnostic Report
        </button>
      </main>

      {/* ⚠️ FIXED: NO jsx keyword */}
      <style>{`
        .detect-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            sans-serif;
          color: white;
        }

        .page-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .nav-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .detect-main {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
        }

        .detect-card {
          width: 100%;
          display: flex;
          gap: 1.75rem;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 22px;
          padding: 1.75rem 2rem;
          backdrop-filter: blur(18px);
        }

        .image-preview {
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          min-height: 230px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

      `}</style>
    </div>
  );
}
