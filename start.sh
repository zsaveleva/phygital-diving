#!/bin/bash
set -e

echo "🌊 Запуск Фиджитал-Дайвинг..."

# Backend
echo "▶ Запуск FastAPI backend (порт 8000)..."
cd backend

if [ ! -d ".venv" ]; then
  echo "  Создание виртуального окружения..."
  python3 -m venv .venv
fi

source .venv/bin/activate
pip install -q -r requirements.txt

uvicorn app.main:app --reload --port 8000 &
BACKEND_PID=$!
echo "  Backend PID: $BACKEND_PID"

# Frontend
echo "▶ Запуск React frontend (порт 5173)..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo "  Frontend PID: $FRONTEND_PID"

echo ""
echo "✅ Готово!"
echo "   Сайт:  http://localhost:5173"
echo "   API:   http://localhost:8000"
echo "   Docs:  http://localhost:8000/docs"
echo ""
echo "Нажмите Ctrl+C для остановки."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" EXIT
wait
