# Live Weather API

Full-stack weather application with a FastAPI backend and a React frontend.

## Overview

This repository contains the exact app structure from the local `First python/Weather-app` project, organized for GitHub so the source code is visible and easy to run. The backend fetches weather data from OpenWeather, and the frontend provides a weather dashboard with animated backgrounds, voice search, and language switching.

## Stack

- FastAPI
- React
- Tailwind CSS
- Framer Motion
- OpenWeather API

## Project Structure

```text
backend/
  main.py
  requirements.txt
frontend/
  public/
  src/
```

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload
```

Set `OPENWEATHER_API_KEY` in `backend/.env`.

The backend runs on `http://localhost:8000`.

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000` and requests weather data from the backend.

## Features

- Search weather by city
- Animated weather background videos
- Voice search with browser speech recognition
- English, Bangla, and Chinese language options
- Temperature, humidity, wind speed, and condition display

## Notes

- The backend source is mirrored from the local weather app code.
- The repository excludes local virtual environment files and secrets so it stays clean on GitHub.
- `frontend/public/videos/default.mp4` is not tracked because the original file exceeds GitHub's 100 MB file limit.
