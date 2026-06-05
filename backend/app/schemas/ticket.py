from pydantic import BaseModel, ConfigDict, model_validator
from datetime import datetime
from app.schemas.user import UserResponse

class TicketCreate(BaseModel):
    title: str
    description: str
    category: str
    priority: str
    systemImpact: str  # maps to system_impact in DB

class TicketUpdateStatus(BaseModel):
    status: str

class TicketResponse(BaseModel):
    id: str
    ticketNumber: str
    title: str
    description: str
    category: str
    priority: str
    systemImpact: str
    status: str
    createdBy: UserResponse
    createdAt: datetime
    updatedAt: datetime

    @model_validator(mode="before")
    @classmethod
    def map_orm_fields(cls, data):
        # Handle SQLAlchemy model mapping explicitly
        if hasattr(data, "id") and not isinstance(data, dict):
            return {
                "id": str(data.id),
                "ticketNumber": data.ticket_number,
                "title": data.title,
                "description": data.description,
                "category": data.category,
                "priority": data.priority,
                "systemImpact": data.system_impact,
                "status": data.status,
                "createdBy": data.creator,  # maps to relationship
                "createdAt": data.created_at,
                "updatedAt": data.updated_at
            }
        return data

    model_config = ConfigDict(from_attributes=True)
