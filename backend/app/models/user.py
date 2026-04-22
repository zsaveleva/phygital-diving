from sqlalchemy import Column, Integer, String, DateTime, Float, Boolean, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=True)
    hashed_password = Column(String, nullable=False)
    avatar_url = Column(String, nullable=True)
    bio = Column(Text, nullable=True)
    certification_level = Column(String, default="Начинающий")  # Начинающий, OWD, AOW, Rescue, DM, Instructor
    total_dives = Column(Integer, default=0)
    total_depth_max = Column(Float, default=0.0)
    ndl_cert_number = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    dive_sessions = relationship("DiveSession", back_populates="user")
    cyber_sessions = relationship("CyberSession", back_populates="user")
    user_achievements = relationship("UserAchievement", back_populates="user")
    training_logs = relationship("TrainingLog", back_populates="user")
