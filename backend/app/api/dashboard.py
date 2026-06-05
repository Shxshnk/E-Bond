from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.services import ticket as ticket_service

router = APIRouter()

@router.get("/stats")
def read_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    stats = ticket_service.get_dashboard_stats(db)
    return stats
