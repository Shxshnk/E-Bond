from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.schemas.ticket import TicketCreate, TicketResponse, TicketUpdateStatus
from app.services import ticket as ticket_service
from typing import List, Optional

router = APIRouter()

@router.post("", response_model=TicketResponse)
def create_ticket(
    ticket_in: TicketCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ticket = ticket_service.create_ticket(db, ticket_in=ticket_in, creator_id=current_user.id)
    return ticket

@router.get("", response_model=List[TicketResponse])
def read_tickets(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    tickets = ticket_service.get_tickets(db, skip=skip, limit=limit, status=status, priority=priority)
    return tickets

@router.get("/{id}", response_model=TicketResponse)
def read_ticket(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ticket = ticket_service.get_ticket(db, ticket_id=id)
    if not ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found",
        )
    return ticket

@router.put("/{id}", response_model=TicketResponse)
def update_ticket(
    id: int,
    ticket_in: TicketCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_ticket = ticket_service.get_ticket(db, ticket_id=id)
    if not db_ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found",
        )
    ticket = ticket_service.update_ticket(db, db_ticket=db_ticket, ticket_update=ticket_in)
    return ticket

@router.patch("/{id}/status", response_model=TicketResponse)
def update_ticket_status(
    id: int,
    status_in: TicketUpdateStatus,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_ticket = ticket_service.get_ticket(db, ticket_id=id)
    if not db_ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found",
        )
    ticket = ticket_service.update_ticket_status(db, db_ticket=db_ticket, status=status_in.status)
    return ticket

@router.delete("/{id}", response_model=dict)
def delete_ticket(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    success = ticket_service.delete_ticket(db, ticket_id=id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_444_NOT_FOUND if hasattr(status, "HTTP_444_NOT_FOUND") else status.HTTP_404_NOT_FOUND,
            detail="Ticket not found",
        )
    return {"success": True}
