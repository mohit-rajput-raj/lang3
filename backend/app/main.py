from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.router import api_router

app = FastAPI(title='FastAPI Project')

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)


@app.get('/api/v1/')
def read_root():
    return {'message': 'Welcome to FastAPI'}

@app.get('/api/v1/books')
def get_books():
    return {
        "source": "Python FastAPI Backend",
        "data": [
            {"id": 1, "title": "The Alchemist", "author": "Paulo Coelho", "rating": 4.5},
            {"id": 2, "title": "Atomic Habits", "author": "James Clear", "rating": 4.8},
            {"id": 3, "title": "Deep Work", "author": "Cal Newport", "rating": 4.6},
        ]
    }

# Dummy tasks data
@app.get('/api/v1/tasks')
def get_tasks():
    return {
        "source": "Python FastAPI Backend",
        "data": [
            {"id": 1, "task": "Build REST API", "status": "completed", "priority": "high"},
            {"id": 2, "task": "Write unit tests", "status": "in-progress", "priority": "medium"},
            {"id": 3, "task": "Deploy to cloud", "status": "pending", "priority": "low"},
        ]
    }
