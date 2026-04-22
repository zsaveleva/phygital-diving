from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    SECRET_KEY: str = "phygital-diving-super-secret-key-2025-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    DATABASE_URL: str = "sqlite:///./phygital_diving.db"

    class Config:
        env_file = ".env"


settings = Settings()
