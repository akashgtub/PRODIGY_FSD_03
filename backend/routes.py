from fastapi import APIRouter, HTTPException, Query, Body
from pymongo import MongoClient, TEXT
from datetime import datetime, timedelta
from typing import List, Optional, Dict, Any
from models import DashboardStats, Product, Vendor, User, Order, OrderItem, Transaction
from database import DatabaseManager
import uuid

router = APIRouter()

@router.post("/auth/register")
async def register_admin(data: Dict[str, Any]):
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        # In a real app, hash password and check email exists
        role = "admin" if data.get("admin_id", "").startswith("admin_") else "customer"
        user_dict = {
            "_id": str(uuid.uuid4()),
            "name": data["name"],
            "email": data["email"],
            "admin_id": data.get("admin_id"),
            "password": data["password"], # Plaintext for demo
            "role": role,
            "status": "active",
            "created_at": datetime.now()
        }
        db_manager.db.users.insert_one(user_dict)
        return {"message": "User registered successfully", "user": user_dict["name"], "role": user_dict["role"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/auth/login")
async def login_admin(data: Dict[str, Any]):
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        user = db_manager.db.users.find_one({"email": data["email"], "password": data["password"]})
        if user:
            return {"message": "Login successful", "user": user["name"], "role": user.get("role", "customer")}
        else:
            raise HTTPException(status_code=401, detail="Invalid email or password")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- Dashboard & Analytics (Aggregation Pipelines) ---

@router.get("/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats():
    """Demonstrates MongoDB Aggregation Framework"""
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        collections = db_manager.get_collections()
        
        total_users = collections['users'].count_documents({})
        total_products = collections['products'].count_documents({})
        total_vendors = collections['vendors'].count_documents({})
        total_orders = collections['orders'].count_documents({})
        
        # Aggregation: Summing total revenue
        revenue_pipeline = [
            {"$group": {"_id": None, "total": {"$sum": "$total_amount"}}}
        ]
        revenue_result = list(collections['orders'].aggregate(revenue_pipeline))
        total_revenue = revenue_result[0]['total'] if revenue_result else 0
        
        return DashboardStats(
            total_users=total_users,
            total_products=total_products,
            total_vendors=total_vendors,
            total_orders=total_orders,
            total_revenue=total_revenue
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- Product Management (Text Search & Advanced Queries) ---

@router.get("/products")
async def get_products(
    category: Optional[str] = None,
    brand: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    search: Optional[str] = None, # Simple regex search fallback
    sort_by: str = Query("created_at", enum=["price", "popularity", "rating", "newest"]),
    limit: int = 20,
    skip: int = 0
):
    """Demonstrates Indexing, Sorting, and Pagination"""
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        collections = db_manager.get_collections()
        
        query = {}
        if category: query["category"] = category
        if brand: query["brand"] = brand
        
        if min_price is not None or max_price is not None:
             price_q = {}
             if min_price is not None: price_q["$gte"] = min_price
             if max_price is not None: price_q["$lte"] = max_price
             query["price"] = price_q
             
        if search:
            query["name"] = {"$regex": search, "$options": "i"}
            
        sort_field = sort_by if sort_by != "newest" else "created_at"
        products = list(collections['products'].find(query)
                        .sort(sort_field, -1)
                        .skip(skip)
                        .limit(limit))
        return products
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/products/search")
async def text_search_products(q: str):
    """Demonstrates MongoDB Full-Text Search ($text)"""
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        collections = db_manager.get_collections()
        
        # Using $text operator for optimized searching
        query = {"$text": {"$search": q}}
        products = list(collections['products'].find(query))
        return products
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/products")
async def create_product(product: Product):
    """Demonstrates CRUD (Create)"""
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        collections = db_manager.get_collections()
        p_dict = product.model_dump(by_alias=True, exclude={"id"})
        p_dict["_id"] = str(uuid.uuid4())
        collections['products'].insert_one(p_dict)
        return {"id": p_dict["_id"], "message": "Product added"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- Order Management (Transactions & Stock Updates) ---

@router.post("/orders/place")
async def place_order(order_data: Dict[str, Any]):
    """Demonstrates MongoDB Transactions (Simulated)"""
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        client = db_manager.client
        db = db_manager.db
        
        # In a real app, use a session/transaction here
        # For simplicity in this demo environment, we loop through items
        
        items = order_data.get("items", [])
        if not items:
            raise HTTPException(status_code=400, detail="No items in order")

        for item in items:
            product_id = item["product_id"]
            qty = item["quantity"]
            
            # 1. Check & Update Stock
            update_res = db.products.update_one(
                {"_id": product_id, "stock": {"$gte": qty}},
                {"$inc": {"stock": -qty}}
            )
            
            if update_res.matched_count == 0:
                # If product doesn't exist or insufficient stock, we might want to roll back, 
                # but for this demo we'll just log or raise error
                raise HTTPException(status_code=400, detail=f"Insufficient stock for product {item.get('product_name', product_id)}")
        
        # 2. Create Order with default statuses if not provided
        order_data["_id"] = str(uuid.uuid4())
        order_data["created_at"] = datetime.now()
        
        if "order_status" not in order_data:
            order_data["order_status"] = "pending"
        if "payment_status" not in order_data:
            order_data["payment_status"] = "completed" # For this demo, we assume payment success
            
        db.orders.insert_one(order_data)
        
        # 3. Create a Transaction record as well
        transaction = {
            "_id": str(uuid.uuid4()),
            "order_id": order_data["_id"],
            "user_id": order_data.get("user_id", "anonymous"),
            "user_name": order_data.get("user_name", "Guest"),
            "amount": order_data["total_amount"],
            "method": order_data.get("payment_method", "Credit Card"),
            "status": "success",
            "timestamp": datetime.now()
        }
        db.transactions.insert_one(transaction)
        
        return {"order_id": order_data["_id"], "message": "Order placed successfully"}
            
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/orders")
async def get_orders():
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        # Ensure we Map potential old 'status' field to 'order_status' if needed, 
        # but for now we just return as is.
        orders = list(db_manager.db.orders.find().sort("created_at", -1))
        return orders
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/transactions")
async def get_transactions():
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        transactions = list(db_manager.db.transactions.find().sort("timestamp", -1))
        return transactions
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/users")
async def get_users():
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        users = list(db_manager.db.users.find().sort("created_at", -1))
        return users
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/orders/{order_id}")
async def update_order_status(order_id: str, data: Dict[str, Any]):
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        status = data.get("status")
        if not status:
            raise HTTPException(status_code=400, detail="Status is required")
            
        res = db_manager.db.orders.update_one(
            {"_id": order_id},
            {"$set": {"order_status": status}}
        )
        if res.matched_count == 0:
            raise HTTPException(status_code=404, detail="Order not found")
            
        return {"message": f"Order {order_id} updated to {status}"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/vendors")
async def get_vendors():
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        vendors = list(db_manager.db.vendors.find().sort("rating", -1))
        return vendors
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/analytics/ai-insights")
async def get_ai_insights():
    """Demonstrates AI-Powered Data Analysis from MongoDB"""
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        collections = db_manager.get_collections()
        
        # 1. Advanced Aggregation: Growth Analysis
        total_products = collections['products'].count_documents({})
        low_stock_risk = collections['products'].count_documents({"stock": {"$lte": 10}})
        
        # 2. Aggregation: Top Performing Categories
        pipeline = [
            {"$group": {"_id": "$category", "count": {"$sum": 1}, "avg_price": {"$avg": "$price"}}},
            {"$sort": {"count": -1}}
        ]
        categories = list(collections['products'].aggregate(pipeline))
        
        # 3. Aggregation: Revenue Trends (Last 30 days simulated)
        revenue_pipeline = [
            {"$group": {"_id": None, "total": {"$sum": "$total_amount"}}}
        ]
        rev_res = list(collections['orders'].aggregate(revenue_pipeline))
        total_rev = rev_res[0]['total'] if rev_res else 0
        
        # "AI" Analysis Logic (Heuristics based on real data)
        health_score = 100 - (low_stock_risk * 5) # Stock health
        recommendation = "Maintain current inventory. High demand in category: " + (categories[0]['_id'] if categories else "N/A")
        
        return {
            "health_score": max(health_score, 0),
            "recommendation": recommendation,
            "category_distribution": categories,
            "stock_risk_count": low_stock_risk,
            "business_summary": f"Business is currently processing {total_rev:,.2f} in revenue with {total_products} unique product lines as in our latest analysis."
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- Data Generation ---

@router.post("/database/generate-sample-data")
async def generate_sample_data():
    try:
        db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
        result = db_manager.generate_sample_data()
        return {"message": "Professional sample data generated", "details": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
