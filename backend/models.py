from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Optional, Dict, Any

class User(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    name: str
    email: str
    admin_id: Optional[str] = None
    password: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    status: str = "active" # active, blocked
    role: str = "customer" # customer, admin
    order_count: int = 0
    total_spent: float = 0.0
    created_at: datetime = Field(default_factory=datetime.now)

class Attribute(BaseModel):
    name: str
    value: str

class Variant(BaseModel):
    id: str
    name: str
    options: List[str]

class Review(BaseModel):
    user_id: str
    user_name: str
    rating: int = Field(ge=1, le=5)
    comment: str
    created_at: datetime = Field(default_factory=datetime.now)

class Product(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    name: str
    category: str
    subcategory: Optional[str] = None
    brand: Optional[str] = None
    price: float
    discount_price: Optional[float] = None
    stock: int
    low_stock_threshold: int = 10
    vendor_id: str
    vendor_name: Optional[str] = None
    description: str
    status: str = "active" # active, inactive, draft, pending_approval
    attributes: List[Attribute] = []
    variants: List[Variant] = []
    reviews: List[Review] = []
    is_featured: bool = False
    is_sponsored: bool = False
    tags: List[str] = []
    search_keywords: List[str] = []
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    popularity_score: float = 0.0
    rating: float = 0.0
    created_at: datetime = Field(default_factory=datetime.now)

class Vendor(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    name: str
    email: str
    phone: str
    company: str
    logo: Optional[str] = None
    is_verified: bool = False
    kyc_status: str = "pending" # pending, verified, rejected
    rating: float = 0.0
    commission_rate: float = 10.0
    total_products: int = 0
    performance_score: float = 0.0
    total_sales: float = 0.0
    balance: float = 0.0
    created_at: datetime = Field(default_factory=datetime.now)

class OrderItem(BaseModel):
    product_id: str
    product_name: str
    quantity: int
    price: float
    image: Optional[str] = None

class OrderStatusHistory(BaseModel):
    status: str
    timestamp: datetime = Field(default_factory=datetime.now)
    comment: Optional[str] = None

class Order(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    user_id: str
    user_name: str
    items: List[OrderItem]
    total_amount: float
    order_status: str = "pending"  # pending, confirmed, shipped, delivered, cancelled, returned, refunded
    status_history: List[OrderStatusHistory] = []
    payment_method: str
    payment_status: str = "pending" # pending, completed, failed, refunded
    shipping_address: str
    tracking_id: Optional[str] = None
    invoice_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)

class Transaction(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    order_id: str
    user_id: str
    user_name: str
    amount: float
    currency: str = "USD"
    method: str
    status: str = "success" # success, failed, processing, refunded
    gateway: str = "Stripe"
    timestamp: datetime = Field(default_factory=datetime.now)

class DashboardStats(BaseModel):
    total_users: int
    total_products: int
    total_vendors: int
    total_orders: int
    total_revenue: float

