import os
import sys
from pymongo import MongoClient
from dotenv import load_dotenv

# Add backend to path to import DatabaseManager
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from database import DatabaseManager

def refresh():
    load_dotenv(os.path.join(os.getcwd(), 'backend', '.env'))
    
    # Defaults from main.py if .env is missing
    mongodb_url = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    database_name = os.getenv("DATABASE_NAME", "ecommerce_db")
    
    print(f"Connecting to MongoDB at {mongodb_url}...")
    try:
        db_manager = DatabaseManager(mongodb_url, database_name)
        print("Starting sample data generation...")
        stats = db_manager.generate_sample_data()
        print("Data generation complete!")
        print(f"Generated: {stats}")
    except Exception as e:
        print(f"Error: {e}")
        print("Make sure MongoDB is running.")

if __name__ == "__main__":
    refresh()
