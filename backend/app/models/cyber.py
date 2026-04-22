from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base


class CyberSession(Base):
    __tablename__ = "cyber_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    game_mode = Column(String, nullable=False)  # simulation, vr_dive, underwater_nav, obstacle_course
    session_date = Column(DateTime(timezone=True), nullable=False)
    duration_minutes = Column(Integer, nullable=False)
    score = Column(Integer, default=0)
    accuracy = Column(Float, nullable=True)     # точность в %
    level_reached = Column(Integer, default=1)
    is_ranked = Column(Boolean, default=False)  # рейтинговый матч
    rank_points_delta = Column(Integer, default=0)
    notes = Column(Text, nullable=True)
    points_earned = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="cyber_sessions")
