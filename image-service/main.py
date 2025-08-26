from fastapi import FastAPI
from image_upload import router as upload_router
from image_download import router as download_router

app = FastAPI(title="Image Service")

# Include routers
app.include_router(upload_router)
app.include_router(download_router)

@app.get("/")
def root():
    return {"message": "Image service is running"}
