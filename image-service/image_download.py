from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from auth import verify_token
from storage import get_file

router = APIRouter(prefix="/download", tags=["download"])

@router.get("/{filename}")
def download_image(
    filename: str,
    token_data: dict = Depends(verify_token)
):
    try:
        file_path = get_file(filename)
        return FileResponse(file_path)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="File not found")
