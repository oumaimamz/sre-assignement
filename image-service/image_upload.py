from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from auth import verify_token
from storage import save_file
from models import UploadResponse, SessionLocal, User, Image
from sqlalchemy.orm import Session

router = APIRouter(prefix="/upload", tags=["upload"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=UploadResponse)
def upload_image(
    token_data: dict = Depends(verify_token),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    try:
        # Get user from database
        user = db.query(User).filter(User.username == token_data["username"]).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        # Save file to storage
        file_path = save_file(file)
        
        # Save image metadata to database
        image = Image(
            user_id=user.id,
            filename=file_path.split('/')[-1],  # Get filename from path
            original_filename=file.filename,
            file_path=file_path,
            file_size=file.size,
            mime_type=file.content_type
        )
        
        db.add(image)
        db.commit()
        db.refresh(image)
        
        return {"username": token_data["username"], "file_path": file_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))