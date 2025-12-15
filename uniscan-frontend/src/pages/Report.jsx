import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Report() {
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔗 Fetch report from backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/report", {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        // ⏳ artificial delay for demo
        setTimeout(() => {
          setReport(data);
          setLoading(false);
        }, 1200);
      })
      .catch((err) => {
        console.error("Backend error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="report-page">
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

      <main className="report-main">
        <h4 className="section-title">Diagnostic Report</h4>

        {loading && <p>Generating diagnostic report...</p>}

        {report && (
          <div className="report-card">
            <div className="report-header">
              <div>
                <p><b>Patient ID:</b> {report.patient_id}</p>
                <p><b>Scan Type:</b> {report.scan_type}</p>
                <p><b>Body Part:</b> Brain</p>
              </div>
              <div className="report-meta">
                <p><b>Date:</b> {new Date().toLocaleDateString()}</p>
                <p><b>Report ID:</b> RPT-2025-001</p>
              </div>
            </div>

            <hr className="divider" />

            <div className="report-section">
              <p><b>Diagnosis:</b> {report.diagnosis}</p>
              <p><b>Confidence:</b> {report.confidence}</p>
              <p><b>Location:</b> Left Hemisphere</p>
            </div>

            <div className="report-section">
              <p className="report-label"><b>Summary:</b></p>
              <p className="report-text">{report.summary}</p>
            </div>

            <div className="report-section">
              <p className="report-label"><b>Recommendations:</b></p>
              <ul className="report-list">
                <li>Schedule follow-up MRI with contrast.</li>
                <li>Consult neurology and oncology departments.</li>
                <li>Correlate with patient symptoms and lab findings.</li>
              </ul>
            </div>
          </div>
        )}

        <div className="report-actions">
          <button className="btn primary">
            Download Report (PDF)
          </button>
          <button
            className="btn secondary"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </main>
<style jsx>{`
        .report-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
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

        .report-main {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
        }

        .section-title {
          font-size: 1.4rem;
          font-weight: 600;
          text-align: center;
        }

        .report-card {
          width: 100%;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 1.75rem 2rem;
          backdrop-filter: blur(18px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .report-header {
          display: flex;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          font-size: 0.98rem;
        }

        .report-header p {
          margin: 0.15rem 0;
        }

        .report-meta {
          text-align: right;
        }

        .divider {
          border: none;
          border-top: 1px solid rgba(255, 255, 255, 0.25);
          margin: 0.5rem 0 0.75rem;
        }

        .report-section {
          font-size: 0.98rem;
        }

        .report-label {
          margin-bottom: 0.35rem;
        }

        .report-text {
          margin: 0;
          line-height: 1.5;
          opacity: 0.95;
        }

        .report-list {
          margin: 0.25rem 0 0;
          padding-left: 1.2rem;
          line-height: 1.5;
        }

        .report-list li {
          margin-bottom: 0.25rem;
        }

        .report-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          padding: 0.85rem 1.8rem;
          border-radius: 999px;
          border: none;
          font-size: 0.98rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .btn.primary {
          background: linear-gradient(45deg, #f97373, #ef4444);
          color: white;
          box-shadow: 0 10px 30px rgba(248, 113, 113, 0.5);
        }

        .btn.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(248, 113, 113, 0.7);
        }

        .btn.secondary {
          background: rgba(255, 255, 255, 0.16);
          color: white;
          backdrop-filter: blur(12px);
        }

        .btn.secondary:hover {
          background: rgba(255, 255, 255, 0.24);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .report-page {
            padding: 1.25rem;
          }

          .report-card {
            padding: 1.5rem 1.25rem;
          }

          .report-meta {
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
}
