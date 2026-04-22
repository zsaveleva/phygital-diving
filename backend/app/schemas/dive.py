from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class DiveSessionCreate(BaseModel):
    title: str
    location: Optional[str] = None
    dive_date: datetime
    duration_minutes: int
    max_depth: float
    avg_depth: Optional[float] = None
    water_temp: Optional[float] = None
    visibility: Optional[float] = None
    dive_type: str = "recreational"
    notes: Optional[str] = None
    buddy: Optional[str] = None


class DiveSessionOut(DiveSessionCreate):
    id: int
    user_id: int
    points_earned: int
    created_at: datetime

    class Config:
        from_attributes = True


class CyberSessionCreate(BaseModel):
    game_mode: str
    session_date: datetime
    duration_minutes: int
    score: int = 0
    accuracy: Optional[float] = None
    level_reached: int = 1
    is_ranked: bool = False
    rank_points_delta: int = 0
    notes: Optional[str] = None


class CyberSessionOut(CyberSessionCreate):
    id: int
    user_id: int
    points_earned: int
    created_at: datetime

    class Config:
        from_attributes = True


class TrainingLogCreate(BaseModel):
    activity_type: str
    title: str
    log_date: str  # ISO date string
    duration_minutes: int
    intensity: int = 5
    notes: Optional[str] = None
    plan_id: Optional[int] = None


class TrainingLogOut(TrainingLogCreate):
    id: int
    user_id: int
    completed: bool
    points_earned: int
    created_at: datetime

    class Config:
        from_attributes = True


class DashboardStats(BaseModel):
    total_dives: int
    total_dive_time: int           # минуты
    max_depth_ever: float
    avg_depth: float
    total_cyber_sessions: int
    total_cyber_time: int          # минуты
    best_cyber_score: int
    phygital_rating: int           # суммарный рейтинг
    achievements_count: int
    streak_days: int               # дни активности подряд
    rank: str                      # Bronze, Silver, Gold, Platinum, Diamond
    rank_percentile: float
