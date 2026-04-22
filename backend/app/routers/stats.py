from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.models.user import User
from app.models.dive import DiveSession
from app.models.cyber import CyberSession
from app.models.achievement import UserAchievement
from app.models.training import TrainingLog
from app.schemas.dive import DashboardStats
from app.auth.deps import get_current_user
from datetime import date, timedelta

router = APIRouter(prefix="/stats", tags=["stats"])


def get_rank(rating: int) -> tuple[str, float]:
    thresholds = [
        (5000, "Diamond", 99.0),
        (3000, "Platinum", 95.0),
        (1500, "Gold", 80.0),
        (700, "Silver", 60.0),
        (0, "Bronze", 0.0),
    ]
    for threshold, rank, percentile in thresholds:
        if rating >= threshold:
            return rank, percentile
    return "Bronze", 0.0


def calculate_streak(logs: list) -> int:
    if not logs:
        return 0
    dates = sorted({log.log_date for log in logs}, reverse=True)
    streak = 0
    today = date.today()
    for i, d in enumerate(dates):
        expected = today - timedelta(days=i)
        if d == expected:
            streak += 1
        else:
            break
    return streak


@router.get("/dashboard", response_model=DashboardStats)
def dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    dives = db.query(DiveSession).filter(DiveSession.user_id == current_user.id).all()
    cyber = db.query(CyberSession).filter(CyberSession.user_id == current_user.id).all()
    logs = db.query(TrainingLog).filter(TrainingLog.user_id == current_user.id).all()
    ach_count = db.query(UserAchievement).filter(UserAchievement.user_id == current_user.id).count()

    total_dive_time = sum(d.duration_minutes for d in dives)
    max_depth = max((d.max_depth for d in dives), default=0.0)
    avg_depth = (sum(d.max_depth for d in dives) / len(dives)) if dives else 0.0
    total_cyber_time = sum(c.duration_minutes for c in cyber)
    best_score = max((c.score for c in cyber), default=0)

    dive_pts = sum(d.points_earned for d in dives)
    cyber_pts = sum(c.points_earned for c in cyber)
    training_pts = sum(l.points_earned for l in logs)
    phygital_rating = dive_pts + cyber_pts + training_pts

    rank, percentile = get_rank(phygital_rating)
    streak = calculate_streak(logs)

    return DashboardStats(
        total_dives=len(dives),
        total_dive_time=total_dive_time,
        max_depth_ever=max_depth,
        avg_depth=round(avg_depth, 1),
        total_cyber_sessions=len(cyber),
        total_cyber_time=total_cyber_time,
        best_cyber_score=best_score,
        phygital_rating=phygital_rating,
        achievements_count=ach_count,
        streak_days=streak,
        rank=rank,
        rank_percentile=percentile,
    )
