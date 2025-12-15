import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Fusion() {
  const navigate = useNavigate();

  const [ctImage, setCtImage] = useState(null);
  const [mriImage, setMriImage] = useState(null);
  const [fusedImage, setFusedImage] = useState(null);
  const [fusionLoading, setFusionLoading] = useState(true);

  useEffect(() => {
    // Load previews immediately
    setCtImage(localStorage.getItem("ctPreview"));
    setMriImage(localStorage.getItem("mriPreview"));

    // Simulate fusion processing delay
    setTimeout(() => {
      setFusedImage(localStorage.getItem("fusedImage"));
      setFusionLoading(false);
    }, 5000); // ⏳ 5 seconds
  }, []);

  return (
    <div className="fusion-page">
      <header className="page-header">
        <h3 className="nav-title">UNISCAN-AI</h3>
        <nav className="page-nav">
          <span>File Upload</span>
          <span>→</span>
          <span>Fusion</span>
          <span>→</span>
          <span>Abnormality Detection</span>
          <span>→</span>
          <span>Report</span>
        </nav>
      </header>

      <main className="fusion-main">
        <h4 className="section-title">Uploaded Images & Fused Output</h4>

        <div className="image-row">
          {/* CT IMAGE */}
          <div className="image-card">
            <div className="image-label">CT Image</div>
            <div className="image-preview">
              {ctImage ? (
                <img src={ctImage} alt="CT Preview" />
              ) : (
                <span className="placeholder">CT Preview</span>
              )}
            </div>
          </div>

          {/* MRI IMAGE */}
          <div className="image-card">
            <div className="image-label">MRI Image</div>
            <div className="image-preview">
              {mriImage ? (
                <img src={mriImage} alt="MRI Preview" />
              ) : (
                <span className="placeholder">MRI Preview</span>
              )}
            </div>
          </div>

          {/* FUSED IMAGE */}
          <div className="image-card">
            <div className="image-label">Fused Image</div>
            <div className="image-preview">
              {fusionLoading ? (
                <span className="placeholder">
                  🔄 Processing fusion...
                </span>
              ) : fusedImage ? (
                <img src={fusedImage} alt="Fused Output" />
              ) : (
                <span className="placeholder">Fused Preview</span>
              )}
            </div>
          </div>
        </div>

        <button
          className="fusion-next-btn"
          onClick={() => navigate("/detection")}
          disabled={fusionLoading}
        >
          {fusionLoading
            ? "Fusion in progress..."
            : "Run Abnormality Detection"}
        </button>
      </main>

      <style jsx>{`
        .fusion-page {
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
          margin: 0 0 1rem 0;
          background: linear-gradient(45deg, #fff, #f0f0f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .page-nav {
          font-size: 1.05rem;
          opacity: 0.9;
          font-weight: 500;
        }

        .page-nav span {
          display: inline-block;
          margin: 0 0.25rem;
        }

        .fusion-main {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
        }

        .section-title {
          font-size: 1.3rem;
          font-weight: 600;
          text-align: center;
        }

        .image-row {
          display: flex;
          gap: 2rem;
          width: 100%;
          justify-content: center;
          flex-wrap: wrap;
        }

        .image-card {
          flex: 1 1 260px;
          max-width: 320px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 1rem 1.25rem 1.5rem;
          backdrop-filter: blur(18px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .image-label {
          font-size: 1rem;
          font-weight: 600;
          opacity: 0.9;
        }

        .image-preview {
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: rgba(0, 0, 0, 0.25);
          min-height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .placeholder {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.95rem;
          letter-spacing: 0.03em;
          border-style: dashed;
        }

        .fusion-next-btn {
          margin-top: 0.5rem;
          padding: 1rem 2.5rem;
          border-radius: 16px;
          border: none;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          background: linear-gradient(45deg, #f97373, #ef4444);
          color: white;
          box-shadow: 0 10px 30px rgba(248, 113, 113, 0.5);
          transition: all 0.25s ease;
        }

        .fusion-next-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 40px rgba(248, 113, 113, 0.7);
        }

        @media (max-width: 768px) {
          .fusion-page {
            padding: 1.25rem;
          }

          .image-row {
            gap: 1.5rem;
          }

          .image-card {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
