from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import os
from dotenv import load_dotenv
from routes import router as analytics_router
from database import DatabaseManager

load_dotenv()

app = FastAPI(title="E-Commerce Admin Dashboard API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "ecommerce_db")
client = MongoClient(MONGODB_URL)
db = client[DATABASE_NAME]

# Create database manager instance
db_manager = DatabaseManager(MONGODB_URL, DATABASE_NAME)

# Add routes
app.include_router(analytics_router, prefix="/api", tags=["analytics"])

@app.get("/")
async def root():
    return {"message": "E-Commerce Admin Dashboard API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "database": "connected" if client else "disconnected"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
