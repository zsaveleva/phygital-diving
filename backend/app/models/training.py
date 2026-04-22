from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Boolean, Date
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base


class TrainingPlan(Base):
    __tablename__ = "training_plans"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String, nullable=False)  # diving, cyber, fitness, combined
    duration_weeks = Column(Integer, default=4)
    difficulty = Column(String, default="beginner")  # beginner, intermediate, advanced
    is_active = Column(Boolean, default=True)


class TrainingLog(Base):
    __tablename__ = "training_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    plan_id = Column(Integer, ForeignKey("training_plans.id"), nullable=True)
    activity_type = Column(String, nullable=False)  # pool, open_water, gym, cyber, theory
    title = Column(String, nullable=False)
    log_date = Column(Date, nullable=False)
    duration_minutes = Column(Integer, nullable=False)
    intensity = Column(Integer, default=5)  # 1-10
    notes = Column(Text, nullable=True)
    completed = Column(Boolean, default=True)
    points_earned = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="training_logs")
