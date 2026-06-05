from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.ticket import Ticket
from app.schemas.ticket import TicketCreate
from typing import List, Optional

def get_ticket(db: Session, ticket_id: int) -> Ticket | None:
    return db.query(Ticket).filter(Ticket.id == ticket_id).first()

def get_tickets(
    db: Session, 
    skip: int = 0, 
    limit: int = 100, 
    status: Optional[str] = None, 
    priority: Optional[str] = None
) -> List[Ticket]:
    query = db.query(Ticket)
    if status:
        query = query.filter(Ticket.status == status)
    if priority:
        query = query.filter(Ticket.priority == priority)
    return query.order_by(Ticket.created_at.desc()).offset(skip).limit(limit).all()

def create_ticket(db: Session, ticket_in: TicketCreate, creator_id: int) -> Ticket:
    # Generate unique ticket number based on sequence
    max_id = db.query(func.max(Ticket.id)).scalar() or 0
    ticket_number = f"EB-{1000 + max_id + 1}"
    
    db_ticket = Ticket(
        ticket_number=ticket_number,
        title=ticket_in.title,
        description=ticket_in.description,
        category=ticket_in.category,
        priority=ticket_in.priority,
        system_impact=ticket_in.systemImpact,  # maps from systemImpact in schemas
        status="open",
        created_by=creator_id
    )
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

def update_ticket_status(db: Session, db_ticket: Ticket, status: str) -> Ticket:
    db_ticket.status = status
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

def update_ticket(db: Session, db_ticket: Ticket, ticket_update: TicketCreate) -> Ticket:
    db_ticket.title = ticket_update.title
    db_ticket.description = ticket_update.description
    db_ticket.category = ticket_update.category
    db_ticket.priority = ticket_update.priority
    db_ticket.system_impact = ticket_update.systemImpact
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

def delete_ticket(db: Session, ticket_id: int) -> bool:
    db_ticket = get_ticket(db, ticket_id)
    if not db_ticket:
        return False
    db.delete(db_ticket)
    db.commit()
    return True

def get_dashboard_stats(db: Session):
    total = db.query(Ticket).count()
    open_count = db.query(Ticket).filter(Ticket.status == "open").count()
    pending = db.query(Ticket).filter(Ticket.status == "pending").count()
    resolved = db.query(Ticket).filter(Ticket.status == "resolved").count()
    
    return {
        "totalTickets": total,
        "openTickets": open_count,
        "pendingTickets": pending,
        "resolvedTickets": resolved
    }
