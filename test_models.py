from backend.models import User, Product, Vendor, Order, OrderItem, Transaction, Variant, Attribute
from datetime import datetime
import uuid

# Test User
try:
    u = User(
        name="Test",
        email="test@test.com",
        phone="123",
        address="addr",
        status="active",
        role="customer"
    )
    print("User success")
except Exception as e:
    print(f"User fail: {e}")

# Test Vendor
try:
    v = Vendor(
        name="Test",
        email="test@test.com",
        phone="123",
        company="comp"
    )
    print("Vendor success")
except Exception as e:
    print(f"Vendor fail: {e}")

# Test Product
try:
    p = Product(
        name="Test",
        category="cat",
        price=10.0,
        stock=10,
        vendor_id="123",
        description="desc"
    )
    print("Product success")
except Exception as e:
    print(f"Product fail: {e}")

# Test Order
try:
    o = Order(
        user_id="123",
        user_name="Test",
        items=[OrderItem(product_id="123", product_name="Test", quantity=1, price=10.0)],
        total_amount=10.0,
        payment_method="card",
        shipping_address="addr"
    )
    print("Order success")
except Exception as e:
    print(f"Order fail: {e}")
