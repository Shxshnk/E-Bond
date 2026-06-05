import sys
import os

# Append the current directory to sys.path so we can import app module
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy.orm import Session
from app.database.session import SessionLocal, Base, engine
from app.models.user import User
from app.models.ticket import Ticket
from app.auth.security import get_password_hash

def seed_database():
    print("Connecting to database...")
    db: Session = SessionLocal()
    try:
        # 1. Create Default Users
        admin_email = "admin@ebonding.com"
        db_admin = db.query(User).filter(User.email == admin_email).first()
        if not db_admin:
            print("Creating default admin account (admin@ebonding.com)...")
            db_admin = User(
                name="System Administrator",
                email=admin_email,
                password_hash=get_password_hash("password"),
                role="admin"
            )
            db.add(db_admin)
            db.commit()
            db.refresh(db_admin)
        else:
            print("Admin account (admin@ebonding.com) already exists.")

        gmail_admin_email = "admin@gmail.com"
        db_gmail_admin = db.query(User).filter(User.email == gmail_admin_email).first()
        if not db_gmail_admin:
            print("Creating developer admin account (admin@gmail.com)...")
            db_gmail_admin = User(
                name="Developer Admin",
                email=gmail_admin_email,
                password_hash=get_password_hash("Admin@123"),
                role="admin"
            )
            db.add(db_gmail_admin)
            db.commit()
            db.refresh(db_gmail_admin)
        else:
            print("Developer admin account (admin@gmail.com) already exists.")

        # 2. Create Initial Tickets
        ticket_count = db.query(Ticket).count()
        if ticket_count == 0:
            print("Seeding initial support tickets...")
            initial_tickets = [
                Ticket(
                    ticket_number="EB-1001",
                    title="Database streaming replication latency spike",
                    description="Replication lag between the primary database and slave nodes has exceeded 120 seconds. This is impacting real-time synchronization services and triggering alert monitors.",
                    category="technical",
                    priority="urgent",
                    system_impact="critical",
                    status="open",
                    created_by=db_admin.id
                ),
                Ticket(
                    ticket_number="EB-1002",
                    title="Billing invoice sync error with Stripe gateway",
                    description="Webhooks for successful invoices are returning 500 errors on the integration gateway. Handshakes are failing validation checks.",
                    category="billing",
                    priority="high",
                    system_impact="high",
                    status="pending",
                    created_by=db_admin.id
                ),
                Ticket(
                    ticket_number="EB-1003",
                    title="Customer session timeout loop in partner portal",
                    description="Customers logging in through the partner portal are being thrown into an authentication redirect loop. Clearing cookies resolves the issue momentarily.",
                    category="account",
                    priority="medium",
                    system_impact="medium",
                    status="resolved",
                    created_by=db_admin.id
                )
            ]
            db.add_all(initial_tickets)
            db.commit()
            print("Database seeded with 3 tickets successfully!")
        else:
            print(f"Tickets table already has {ticket_count} tickets. Skipping ticket seeding.")

        print("Seeding complete.")
    except Exception as e:
        print(f"Seeding failed: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    # Ensure tables exist
    Base.metadata.create_all(bind=engine)
    seed_database()
