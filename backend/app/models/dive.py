from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base


class DiveSession(Base):
    __tablename__ = "dive_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    location = Column(String, nullable=True)
    dive_date = Column(DateTime(timezone=True), nullable=False)
    duration_minutes = Column(Integer, nullable=False)  # продолжительность в минутах
    max_depth = Column(Float, nullable=False)          # максимальная глубина в метрах
    avg_depth = Column(Float, nullable=True)
    water_temp = Column(Float, nullable=True)          # температура воды °C
    visibility = Column(Float, nullable=True)          # видимость в метрах
    dive_type = Column(String, default="recreational") # recreational, technical, freediving, night
    notes = Column(Text, nullable=True)
    buddy = Column(String, nullable=True)              # напарник
    points_earned = Column(Integer, default=0)         # очки фиджитал-рейтинга
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="dive_sessions")
