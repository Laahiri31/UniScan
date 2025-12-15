import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const navigate = useNavigate();
  const [ctFile, setCtFile] = useState(null);
  const [mriFile, setMriFile] = useState(null);
  const [ctDragging, setCtDragging] = useState(false);
  const [mriDragging, setMriDragging] = useState(false);
  const ctRef = useRef();
  const mriRef = useRef();

  const handleCtDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setCtDragging(true);
    } else if (e.type === "dragleave") {
      setCtDragging(false);
    }
  }, []);

  const handleMriDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setMriDragging(true);
    } else if (e.type === "dragleave") {
      setMriDragging(false);
    }
  }, []);

  const handleCtDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setCtDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setCtFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleMriDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setMriDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setMriFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleCtSelect = () => {
    ctRef.current?.click();
  };

  const handleMriSelect = () => {
    mriRef.current?.click();
  };

  const handleCtFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setCtFile(e.target.files[0]);
    }
  };

  const handleMriFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setMriFile(e.target.files[0]);
    }
  };

  const handleUploadAndFuse = async () => {
  if (!ctFile || !mriFile) {
    alert("Please select both CT and MRI files");
    return;
  }

  const formData = new FormData();
  formData.append("ct", ctFile);
  formData.append("mri", mriFile);

  const response = await fetch("http://127.0.0.1:8000/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  // ✅ THESE THREE LINES ARE CRITICAL
  localStorage.setItem("ctPreview", URL.createObjectURL(ctFile));
  localStorage.setItem("mriPreview", URL.createObjectURL(mriFile));
  localStorage.setItem("fusedImage", data.fused_image_url);

  navigate("/fusion");
};



  const isFusionReady = ctFile && mriFile;

  return (
    <div className="upload-page">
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

      <main className="upload-main">
        <div className="upload-container">
          <div
            className={`upload-box ${ctDragging ? "dragging" : ""}`}
            onDragEnter={handleCtDrag}
            onDragOver={handleCtDrag}
            onDragLeave={handleCtDrag}
            onDrop={handleCtDrop}
          >
            <input
              ref={ctRef}
              type="file"
              accept=".dcm,.jpg,.jpeg,.png"
              className="file-input"
              onChange={handleCtFileChange}
            />
            <div className="upload-icon">📁</div>
            <p className="upload-text">
              {ctFile ? (
                <>
                  <span className="file-name">{ctFile.name}</span>
                  <span className="status success">✓ Ready</span>
                </>
              ) : (
                "Drag & Drop CT File Here"
              )}
            </p>
            <div className="upload-buttons">
              <button onClick={handleCtSelect} className="select-btn">
                Select File
              </button>
              <button className="upload-btn" disabled>
  UPLOAD
</button>
            </div>
          </div>

          <div
            className={`upload-box ${mriDragging ? "dragging" : ""}`}
            onDragEnter={handleMriDrag}
            onDragOver={handleMriDrag}
            onDragLeave={handleMriDrag}
            onDrop={handleMriDrop}
          >
            <input
              ref={mriRef}
              type="file"
              accept=".dcm,.jpg,.jpeg,.png"
              className="file-input"
              onChange={handleMriFileChange}
            />
            <div className="upload-icon">🧠</div>
            <p className="upload-text">
              {mriFile ? (
                <>
                  <span className="file-name">{mriFile.name}</span>
                  <span className="status success">✓ Ready</span>
                </>
              ) : (
                "Drag & Drop MRI File Here"
              )}
            </p>
            <div className="upload-buttons">
              <button onClick={handleMriSelect} className="select-btn">
                Select File
              </button>
              <button className="upload-btn" disabled>
  UPLOAD
</button>

            </div>
          </div>
        </div>

        <button 
  className={`fusion-btn ${isFusionReady ? "ready" : ""}`} 
  onClick={handleUploadAndFuse}
  disabled={!isFusionReady}
>

          Generate Fused Image
        </button>
      </main>

      <style jsx>{`
        .upload-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
          color: white;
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
          font-size: 1.1rem;
          opacity: 0.9;
          font-weight: 500;
        }

        .page-nav span {
          display: inline-block;
          margin: 0 0.25rem;
        }

        .upload-main {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .upload-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          width: 100%;
        }

        .upload-box {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 2px dashed rgba(255, 255, 255, 0.3);
          border-radius: 24px;
          padding: 3rem 2rem;
          text-align: center;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .upload-box:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.6);
          transform: translateY(-4px);
        }

        .upload-box.dragging {
          background: rgba(255, 255, 255, 0.25);
          border-color: #4ade80;
          transform: scale(1.02);
        }

        .upload-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
        }

        .upload-text {
          margin: 0 0 2rem 0;
          font-size: 1.2rem;
          font-weight: 500;
          color: white;
          min-height: 1.5em;
        }

        .file-name {
          display: block;
          font-size: 1rem;
          margin-bottom: 0.5rem;
          color: #4ade80;
          font-weight: 600;
        }

        .status {
          background: rgba(74, 222, 128, 0.2);
          color: #4ade80;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .upload-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        .select-btn, .upload-btn {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .select-btn {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          backdrop-filter: blur(10px);
        }

        .select-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-1px);
        }

        .upload-btn {
          background: linear-gradient(45deg, #4ade80, #22c55e);
          color: white;
          font-weight: 700;
          box-shadow: 0 4px 15px rgba(74, 222, 128, 0.4);
        }

        .upload-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(74, 222, 128, 0.6);
        }

        .upload-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .fusion-btn {
          padding: 1.25rem 3rem;
          font-size: 1.2rem;
          font-weight: 700;
          border: none;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(20px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }

        .fusion-btn.ready {
          background: linear-gradient(45deg, #3b82f6, #1d4ed8);
          box-shadow: 0 12px 40px rgba(59, 130, 246, 0.4);
        }

        .fusion-btn:hover:not(:disabled) {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.2);
        }

        .fusion-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .file-input {
          position: absolute;
          opacity: 0;
          width: 100%;
          height: 100%;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .upload-container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .upload-page {
            padding: 1rem;
          }
          
          .page-nav {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
