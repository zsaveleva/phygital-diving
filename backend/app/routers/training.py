from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date
from app.core.database import get_db
from app.models.user import User
from app.models.training import TrainingLog
from app.schemas.dive import TrainingLogCreate, TrainingLogOut
from app.auth.deps import get_current_user

router = APIRouter(prefix="/training", tags=["training"])


def points_for_training(activity_type: str, duration: int, intensity: int) -> int:
    base = int(duration * 0.3 * intensity * 0.1)
    bonus = {"open_water": 1.5, "cyber": 1.2, "pool": 1.1, "gym": 1.0, "theory": 0.8}
    return int(base * bonus.get(activity_type, 1.0))


@router.get("/", response_model=List[TrainingLogOut])
def list_logs(
    skip: int = 0,
    limit: int = 30,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return (
        db.query(TrainingLog)
        .filter(TrainingLog.user_id == current_user.id)
        .order_by(TrainingLog.log_date.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


@router.post("/", response_model=TrainingLogOut, status_code=201)
def create_log(
    body: TrainingLogCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    points = points_for_training(body.activity_type, body.duration_minutes, body.intensity)
    log_date = date.fromisoformat(body.log_date)
    log = TrainingLog(
        user_id=current_user.id,
        plan_id=body.plan_id,
        activity_type=body.activity_type,
        title=body.title,
        log_date=log_date,
        duration_minutes=body.duration_minutes,
        intensity=body.intensity,
        notes=body.notes,
        points_earned=points,
    )
    db.add(log)
    db.commit()
    db.refresh(log)
    return log


@router.delete("/{log_id}", status_code=204)
def delete_log(
    log_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    log = db.query(TrainingLog).filter(
        TrainingLog.id == log_id, TrainingLog.user_id == current_user.id
    ).first()
    if not log:
        raise HTTPException(status_code=404, detail="Log not found")
    db.delete(log)
    db.commit()
