from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import shutil
import os

from services.fusion import fuse_images
from services.detection import detect_abnormality
from services.report import generate_report
app = FastAPI(title="UniScan AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

FUSED_IMAGE_PATH = os.path.join(UPLOAD_DIR, "fused.png")

@app.get("/")
def root():
    return {
        "message": "UniScan AI Backend is running"
    }

@app.post("/upload")
async def upload_images(
    ct: UploadFile = File(...),
    mri: UploadFile = File(...)
):
    ct_path = os.path.join(UPLOAD_DIR, "ct.png")
    mri_path = os.path.join(UPLOAD_DIR, "mri.png")

    with open(ct_path, "wb") as f:
        shutil.copyfileobj(ct.file, f)

    with open(mri_path, "wb") as f:
        shutil.copyfileobj(mri.file, f)

    fuse_images(ct_path, mri_path)

    return {
        "message": "Images uploaded and fused successfully",
        "fused_image_url": "http://127.0.0.1:8000/fused-image"
    }

@app.get("/fused-image")
def get_fused_image():
    return FileResponse(
        FUSED_IMAGE_PATH,
        media_type="image/png",
        filename="fused.png"
    )

@app.post("/detect")
def abnormality_detection():
    """
    Returns simulated abnormality detection results.
    """
    return detect_abnormality()

@app.post("/report")
def diagnostic_report():
    """
    Returns AI-generated diagnostic report (mock).
    """
    return generate_report()
