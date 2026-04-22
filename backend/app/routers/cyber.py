from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.user import User
from app.models.cyber import CyberSession
from app.schemas.dive import CyberSessionCreate, CyberSessionOut
from app.auth.deps import get_current_user

router = APIRouter(prefix="/cyber", tags=["cyber"])


def calculate_cyber_points(score: int, is_ranked: bool, accuracy: float) -> int:
    base = int(score * 0.1 + (accuracy or 50) * 0.5)
    return int(base * 1.5) if is_ranked else base


@router.get("/", response_model=List[CyberSessionOut])
def list_sessions(
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return (
        db.query(CyberSession)
        .filter(CyberSession.user_id == current_user.id)
        .order_by(CyberSession.session_date.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


@router.post("/", response_model=CyberSessionOut, status_code=201)
def create_session(
    body: CyberSessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    points = calculate_cyber_points(body.score, body.is_ranked, body.accuracy or 50.0)
    session = CyberSession(**body.model_dump(), user_id=current_user.id, points_earned=points)
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.delete("/{session_id}", status_code=204)
def delete_session(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    session = db.query(CyberSession).filter(
        CyberSession.id == session_id, CyberSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    db.delete(session)
    db.commit()
