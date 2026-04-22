from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from app.core.database import get_db
from app.models.user import User
from app.models.dive import DiveSession
from app.schemas.dive import DiveSessionCreate, DiveSessionOut
from app.auth.deps import get_current_user

router = APIRouter(prefix="/dives", tags=["dives"])


def calculate_dive_points(depth: float, duration: int, dive_type: str) -> int:
    base = int(depth * 2 + duration * 0.5)
    multipliers = {"technical": 1.5, "night": 1.3, "freediving": 1.4, "recreational": 1.0}
    return int(base * multipliers.get(dive_type, 1.0))


@router.get("/", response_model=List[DiveSessionOut])
def list_dives(
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return (
        db.query(DiveSession)
        .filter(DiveSession.user_id == current_user.id)
        .order_by(DiveSession.dive_date.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


@router.post("/", response_model=DiveSessionOut, status_code=201)
def create_dive(
    body: DiveSessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    points = calculate_dive_points(body.max_depth, body.duration_minutes, body.dive_type)
    dive = DiveSession(**body.model_dump(), user_id=current_user.id, points_earned=points)
    db.add(dive)

    current_user.total_dives += 1
    if body.max_depth > current_user.total_depth_max:
        current_user.total_depth_max = body.max_depth

    db.commit()
    db.refresh(dive)
    return dive


@router.delete("/{dive_id}", status_code=204)
def delete_dive(
    dive_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    dive = db.query(DiveSession).filter(
        DiveSession.id == dive_id, DiveSession.user_id == current_user.id
    ).first()
    if not dive:
        raise HTTPException(status_code=404, detail="Dive not found")
    db.delete(dive)
    db.commit()
