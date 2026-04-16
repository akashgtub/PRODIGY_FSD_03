import sys
import os
sys.path.append(os.path.join(os.getcwd(), "backend"))

from backend.database import DatabaseManager
from pydantic import ValidationError
db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
print("Trying to generate sample data...")
try:
    res = db_manager.generate_sample_data()
    print(f"Success: {res}")
except ValidationError as e:
    print(f"Pydantic Validation Error: {e.json()}")
except Exception as e:
    print(f"FAILED: {e}")
    import traceback
    traceback.print_exc()
