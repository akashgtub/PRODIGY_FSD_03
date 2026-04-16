from pymongo import MongoClient, ASCENDING, DESCENDING, TEXT
from datetime import datetime, timedelta
import random
import uuid
from models import User, Product, Vendor, Order, OrderItem, Attribute, Review, OrderStatusHistory

class DatabaseManager:
    def __init__(self, mongodb_url: str, database_name: str):
        self.client = MongoClient(mongodb_url)
        self.db = self.client[database_name]
        self.ensure_indexes()
        # self.ensure_schema_validation()
        
    def get_collections(self):
        return {
            'users': self.db.users,
            'products': self.db.products,
            'vendors': self.db.vendors,
            'orders': self.db.orders,
            'transactions': self.db.transactions
        }

    def ensure_schema_validation(self):
        """Demonstrates MongoDB Schema Validation ($jsonSchema)"""
        try:
            # Enforce validation for 'products' collection
            self.db.command({
                'collMod': 'products',
                'validator': {
                    '$jsonSchema': {
                        'bsonType': 'object',
                        'required': ['name', 'price', 'stock', 'vendor_id'],
                        'properties': {
                            'name': { 'bsonType': 'string', 'description': 'Must be a string' },
                            'price': { 'bsonType': 'double', 'description': 'Must be a double' },
                            'stock': { 'bsonType': 'int', 'minimum': 0, 'description': 'Must be a non-negative integer' },
                            'vendor_id': { 'bsonType': 'string', 'description': 'Must be a string (UUID)' }
                        }
                    }
                }
            })
            
            # Enforce validation for 'users' collection
            self.db.command({
                'collMod': 'users',
                'validator': {
                    '$jsonSchema': {
                        'bsonType': 'object',
                        'required': ['name', 'email', 'role'],
                        'properties': {
                            'email': { 'bsonType': 'string', 'pattern': '^.+@.+$', 'description': 'Must be a valid email' },
                            'role': { 'enum': ['customer', 'admin'], 'description': 'Must be customer or admin' }
                        }
                    }
                }
            })
            print("MongoDB Schema Validation Applied Successfully")
        except Exception as e:
            # If collections don't exist yet, we can ignore or log it
            print(f"Schema validation could not be applied (Collections may be empty): {e}")
    
    def ensure_indexes(self):
        """Demonstrates MongoDB Indexing (Unique, Compound, Text)"""
        collections = self.get_collections()
        
        # Unique index for User email
        collections['users'].create_index([("email", ASCENDING)], unique=True)
        
        # Text index for Product search (Name, Description, Tags)
        collections['products'].create_index([
            ("name", TEXT), 
            ("description", TEXT), 
            ("brand", TEXT),
            ("tags", TEXT)
        ], name="ProductTextIndex")
        
        # Compound index for sorting/filtering
        collections['products'].create_index([("category", ASCENDING), ("price", ASCENDING)])
        
        # Index for Order relationships
        collections['orders'].create_index([("user_id", ASCENDING)])
        collections['orders'].create_index([("created_at", DESCENDING)])
        
        # Index for Transactions
        collections['transactions'].create_index([("timestamp", DESCENDING)])
        collections['transactions'].create_index([("order_id", ASCENDING)])

    def generate_sample_data(self):
        """Generates premium sample data highlighting the new e-commerce features"""
        from models import Transaction, Variant
        collections = self.get_collections()
        
        # Clear existing data
        for collection in collections.values():
            collection.delete_many({})
        
        # 1. Vendors
        vendors_pool = [
            {"company": "Luxe Tech Distribution", "email": "sales@luxetech.com", "name": "James Gordon", "category": "Electronics"},
            {"company": "Vogue Apparel", "email": "partners@vogue.com", "name": "Sarah Miller", "category": "Fashion"},
            {"company": "Zen Home & Decor", "email": "info@zenhome.com", "name": "David Chen", "category": "Home & Kitchen"},
            {"company": "Apex Sports Lab", "email": "contact@apexsports.com", "name": "Marcus Wright", "category": "Sports & Fitness"},
            {"company": "Ink & Quill Publishing", "email": "support@inkandquill.com", "name": "Elena Rossi", "category": "Books & Stationery"},
            {"company": "Ethereal Beauty", "email": "partners@ethereal.com", "name": "Aria Montgomery", "category": "Beauty & Personal Care"},
            {"company": "Terra Organic", "email": "sales@terra.com", "name": "Oliver Thorne", "category": "Grocery & Essentials"},
            {"company": "Titan Automotive", "email": "support@titanauto.com", "name": "Victor Stone", "category": "Automotive"}
        ]
        
        vendor_objs = []
        for v in vendors_pool:
            v_dict = Vendor(
                name=v["name"],
                email=v["email"],
                phone=f"+1 (555) {random.randint(100, 999)}-{random.randint(1000, 9999)}",
                company=v["company"],
                is_verified=True,
                kyc_status="verified",
                commission_rate=random.choice([5.0, 7.5, 10.0, 12.0]),
                rating=round(random.uniform(4.5, 5.0), 1),
                performance_score=round(random.uniform(92.0, 99.5), 1),
                total_sales=random.randint(50000, 1500000),
                balance=random.randint(15000, 250000)
            ).model_dump()
            v_dict['_id'] = str(uuid.uuid4())
            collections['vendors'].insert_one(v_dict)
            vendor_objs.append(v_dict)

        # 2. Users
        users_pool = [
            {"name": "Alice Thompson", "role": "admin", "status": "active", "email": "admin@luxe-ecommerce.com"},
            {"name": "Michael Chen", "role": "customer", "status": "active", "email": "m.chen@outlook.com"},
            {"name": "Sophia Rodriguez", "role": "customer", "status": "active", "email": "sophia.rod@gmail.com"},
            {"name": "David Kim", "role": "customer", "status": "active", "email": "dkim.creative@gmail.com"},
            {"name": "Emma Watson", "role": "customer", "status": "active", "email": "emma.w@univ.edu"},
            {"name": "John Doe", "role": "customer", "status": "active", "email": "john.doe@corporate.com"},
            {"name": "Jane Smith", "role": "customer", "status": "active", "email": "jane_s@freelance.org"},
            {"name": "Robert Brown", "role": "customer", "status": "blocked", "email": "rbrown@isp.net"}
        ]
        
        user_objs = []
        addresses = [
            "725 5th Ave, New York, NY 10022",
            "1600 Amphitheatre Pkwy, Mountain View, CA 94043",
            "221B Baker St, London, UK",
            "1 Infinite Loop, Cupertino, CA 95014",
            "350 5th Ave, New York, NY 10118",
            "Venice Beach, Los Angeles, CA 90291",
            "9th St SE, Washington, DC 20003"
        ]

        for u in users_pool:
            u_dict = User(
                name=u["name"],
                email=u["email"],
                phone=f"+1 (212) 555-{random.randint(1000, 9999)}",
                address=random.choice(addresses),
                status=u["status"],
                role=u["role"],
                order_count=random.randint(5, 75) if u["role"] == "customer" else 0,
                total_spent=random.randint(500, 75000) if u["role"] == "customer" else 0.0
            ).model_dump()
            u_dict['_id'] = str(uuid.uuid4())
            collections['users'].insert_one(u_dict)
            user_objs.append(u_dict)

        # 3. Products - 90+ diverse real-world products
        products_base = [
            # Electronics (26 items)
            {"name": "MacBook Pro M3 Max", "category": "Electronics", "brand": "Apple", "price": 3499.00},
            {"name": "MacBook Air M2", "category": "Electronics", "brand": "Apple", "price": 1199.00},
            {"name": "Sony WH-1000XM5 Headphones", "category": "Electronics", "brand": "Sony", "price": 398.00},
            {"name": "Bose QuietComfort 45 Headphones", "category": "Electronics", "brand": "Bose", "price": 329.00},
            {"name": "iPad Air 10.9-inch (M1)", "category": "Electronics", "brand": "Apple", "price": 599.00},
            {"name": "Samsung Galaxy Tab S9", "category": "Electronics", "brand": "Samsung", "price": 799.00},
            {"name": "Dell UltraSharp 32 4K Monitor", "category": "Electronics", "brand": "Dell", "price": 849.00},
            {"name": "LG 27-inch 4K IPS Monitor", "category": "Electronics", "brand": "LG", "price": 549.00},
            {"name": "Logitech MX Master 3S Mouse", "category": "Electronics", "brand": "Logitech", "price": 99.00},
            {"name": "Apple Magic Keyboard", "category": "Electronics", "brand": "Apple", "price": 179.00},
            {"name": "Razer BlackWidow Keyboard", "category": "Electronics", "brand": "Razer", "price": 139.00},
            {"name": "iPhone 15 Pro Max", "category": "Electronics", "brand": "Apple", "price": 1199.00},
            {"name": "Samsung Galaxy S24 Ultra Phone", "category": "Electronics", "brand": "Samsung", "price": 1299.00},
            {"name": "Google Pixel 8 Pro Phone", "category": "Electronics", "brand": "Google", "price": 999.00},
            {"name": "Sony Alpha 7C II Camera", "category": "Electronics", "brand": "Sony", "price": 2299.00},
            {"name": "Canon EOS R8 Camera", "category": "Electronics", "brand": "Canon", "price": 1499.00},
            {"name": "JBL Flip 6 Portable Speaker", "category": "Electronics", "brand": "JBL", "price": 129.00},
            {"name": "Sonos Era 100 Smart Speaker", "category": "Electronics", "brand": "Sonos", "price": 249.00},
            {"name": "Apple Watch Series 9", "category": "Electronics", "brand": "Apple", "price": 399.00},
            {"name": "Samsung Galaxy Watch 6", "category": "Electronics", "brand": "Samsung", "price": 299.00},
            {"name": "Apple AirPods Pro 2nd Gen Earbuds", "category": "Electronics", "brand": "Apple", "price": 249.00},
            {"name": "Sony WF-1000XM5 Earbuds", "category": "Electronics", "brand": "Sony", "price": 299.00},
            {"name": "Anker 140W USB-C Charger Cable", "category": "Electronics", "brand": "Anker", "price": 55.00},
            {"name": "Samsung 65-inch QLED TV", "category": "Electronics", "brand": "Samsung", "price": 1799.00},
            {"name": "ASUS ROG Gaming Laptop", "category": "Electronics", "brand": "ASUS", "price": 2199.00},
            {"name": "HP Spectre x360 Laptop", "category": "Electronics", "brand": "HP", "price": 1599.00},
            # Fashion (15 items)
            {"name": "Classic Navy Wool Blazer", "category": "Fashion", "brand": "GentleWalk", "price": 345.00},
            {"name": "Merino Wool Crewneck Sweater", "category": "Fashion", "brand": "ComfortKnit", "price": 125.00},
            {"name": "Slim Fit Stretch Chinos", "category": "Fashion", "brand": "TrendCo", "price": 79.00},
            {"name": "Oxford Cotton Dress Shirt", "category": "Fashion", "brand": "RoyalFit", "price": 89.00},
            {"name": "Floral Midi Dress", "category": "Fashion", "brand": "Zara", "price": 65.00},
            {"name": "Classic White Sneakers", "category": "Fashion", "brand": "Nike", "price": 110.00},
            {"name": "Leather Chelsea Boots", "category": "Fashion", "brand": "ClarksUK", "price": 185.00},
            {"name": "Premium Running Shoes", "category": "Fashion", "brand": "Adidas", "price": 139.00},
            {"name": "Canvas Tote Bag", "category": "Fashion", "brand": "EcoCarry", "price": 35.00},
            {"name": "Genuine Leather Backpack", "category": "Fashion", "brand": "LuxeWear", "price": 220.00},
            {"name": "Slim Leather Wallet", "category": "Fashion", "brand": "Bellroy", "price": 79.00},
            {"name": "Polarized Aviator Sunglasses", "category": "Fashion", "brand": "RayBan", "price": 165.00},
            {"name": "Cashmere Scarf", "category": "Fashion", "brand": "ComfortKnit", "price": 95.00},
            {"name": "Slim Fit Denim Jacket", "category": "Fashion", "brand": "Levi'S", "price": 120.00},
            {"name": "Athletic Jogger Pants", "category": "Fashion", "brand": "Nike", "price": 75.00},
            # Home & Kitchen (15 items)
            {"name": "Ceramic Drip Coffee Maker", "category": "Home & Kitchen", "brand": "ZenDesign", "price": 65.00},
            {"name": "Espresso Machine Pro", "category": "Home & Kitchen", "brand": "DeLonghi", "price": 599.00},
            {"name": "Weighted Velvet Throw Blanket", "category": "Home & Kitchen", "brand": "PureRest", "price": 149.00},
            {"name": "Memory Foam Pillow Set", "category": "Home & Kitchen", "brand": "SleepPro", "price": 69.00},
            {"name": "Ergonomic Mesh Office Chair", "category": "Home & Kitchen", "brand": "Steelcase", "price": 899.00},
            {"name": "Marble Top Dining Table", "category": "Home & Kitchen", "brand": "ArtHouse", "price": 1299.00},
            {"name": "LED Desk Lamp Wireless Charging", "category": "Home & Kitchen", "brand": "Taotronics", "price": 49.00},
            {"name": "Non-Stick Cookware Pan Set", "category": "Home & Kitchen", "brand": "Tefal", "price": 179.00},
            {"name": "Cast Iron Skillet Pan", "category": "Home & Kitchen", "brand": "Lodge", "price": 45.00},
            {"name": "Stainless Steel Water Bottle", "category": "Home & Kitchen", "brand": "Hydro Flask", "price": 44.00},
            {"name": "Vitamix Professional Blender", "category": "Home & Kitchen", "brand": "Vitamix", "price": 549.00},
            {"name": "Instant Pot Duo 7-in-1", "category": "Home & Kitchen", "brand": "Instant Pot", "price": 89.00},
            {"name": "Air Purifier HEPA Filter", "category": "Home & Kitchen", "brand": "Levoit", "price": 129.00},
            {"name": "Robot Vacuum Cleaner", "category": "Home & Kitchen", "brand": "Roomba", "price": 379.00},
            {"name": "Bamboo Cutting Board Set", "category": "Home & Kitchen", "brand": "GreenChef", "price": 32.00},
            # Sports & Fitness (12 items)
            {"name": "Carbon Fiber Road Bike", "category": "Sports & Fitness", "brand": "Trek", "price": 4200.00},
            {"name": "Mountain Bike All-Terrain", "category": "Sports & Fitness", "brand": "Giant", "price": 1800.00},
            {"name": "Pro-Grip Natural Rubber Yoga Mat", "category": "Sports & Fitness", "brand": "Lululemon", "price": 128.00},
            {"name": "Resistance Band Set (5-pack)", "category": "Sports & Fitness", "brand": "FitLife", "price": 45.00},
            {"name": "Adjustable Dumbbell Weight Set", "category": "Sports & Fitness", "brand": "Bowflex", "price": 399.00},
            {"name": "Folding Treadmill with Incline", "category": "Sports & Fitness", "brand": "NordicTrack", "price": 1299.00},
            {"name": "Foam Roller Deep Tissue Gym", "category": "Sports & Fitness", "brand": "TriggerPoint", "price": 39.00},
            {"name": "Boxing Gloves 14oz", "category": "Sports & Fitness", "brand": "Everlast", "price": 65.00},
            {"name": "Whey Protein Powder 5lb", "category": "Sports & Fitness", "brand": "Optimum", "price": 89.00},
            {"name": "Running Hydration Vest", "category": "Sports & Fitness", "brand": "Salomon", "price": 115.00},
            {"name": "Swimming Goggles Pro", "category": "Sports & Fitness", "brand": "Speedo", "price": 25.00},
            {"name": "Outdoor Sleeping Bag 0C Rating", "category": "Sports & Fitness", "brand": "REI", "price": 199.00},
            # Books & Stationery (7 items)
            {"name": "Parker Sonnet Fountain Pen", "category": "Books & Stationery", "brand": "Parker", "price": 185.00},
            {"name": "Handcrafted Leather Journal", "category": "Books & Stationery", "brand": "Ink&Quill", "price": 42.00},
            {"name": "Moleskine Notebook Large", "category": "Books & Stationery", "brand": "Moleskine", "price": 28.00},
            {"name": "Watercolor Set 48 Colors", "category": "Books & Stationery", "brand": "Winsor", "price": 55.00},
            {"name": "Programming Guide Book", "category": "Books & Stationery", "brand": "O'Reilly", "price": 49.00},
            {"name": "Art Sketchbook A4", "category": "Books & Stationery", "brand": "Strathmore", "price": 18.00},
            {"name": "Sticky Notes Mega Pack", "category": "Books & Stationery", "brand": "Post-It", "price": 14.00},
            # Beauty & Personal Care (6 items)
            {"name": "Vitamin C Face Serum Skincare", "category": "Beauty & Personal Care", "brand": "CeraVe", "price": 28.00},
            {"name": "Luxury Rose Perfume Fragrance 100ml", "category": "Beauty & Personal Care", "brand": "CHANEL", "price": 150.00},
            {"name": "Hair Dryer 2400W", "category": "Beauty & Personal Care", "brand": "Dyson", "price": 429.00},
            {"name": "Electric Toothbrush Pro", "category": "Beauty & Personal Care", "brand": "Oral-B", "price": 89.00},
            {"name": "Retinol Night Cream Skincare", "category": "Beauty & Personal Care", "brand": "Olay", "price": 35.00},
            {"name": "Natural SPF 50 Sunscreen Cream", "category": "Beauty & Personal Care", "brand": "EltaMD", "price": 42.00},
            # Grocery & Essentials (5 items)
            {"name": "Organic Green Tea Food Pack", "category": "Grocery & Essentials", "brand": "Harney & Sons", "price": 22.00},
            {"name": "Cold Pressed Olive Oil Food 1L", "category": "Grocery & Essentials", "brand": "Kirkland", "price": 18.00},
            {"name": "Dark Chocolate 85 Percent Snack", "category": "Grocery & Essentials", "brand": "Lindt", "price": 12.00},
            {"name": "Organic Honey 500g Food", "category": "Grocery & Essentials", "brand": "Manuka", "price": 35.00},
            {"name": "Mixed Nuts Snack Food Pack 1kg", "category": "Grocery & Essentials", "brand": "Planters", "price": 28.00},
            # Automotive (5 items)
            {"name": "Car Dashboard Camera 4K", "category": "Automotive", "brand": "Vantrue", "price": 129.00},
            {"name": "Portable Car Jump Starter Pack", "category": "Automotive", "brand": "NOCO", "price": 109.00},
            {"name": "Tire Inflator Portable Auto", "category": "Automotive", "brand": "Ryobi", "price": 49.00},
            {"name": "Universal Car Phone Mount", "category": "Automotive", "brand": "iOttie", "price": 29.00},
            {"name": "Car Vacuum Cleaner Cordless Auto", "category": "Automotive", "brand": "Black+Decker", "price": 65.00},
        ]
        
        product_objs = []
        # Generate 1024 products (64 x 16 variations)
        for i in range(1024):
            base_p = random.choice(products_base)
            variations = ["Pro", "Plus", "Lite", "Edition", "Ultra", "Max", "Basic", "Deluxe", "X", "Prime"]
            color_vars = ["Midnight", "Starlight", "Obsidian", "Ivory", "Emerald", "Crimson", "Sapphire", "Golden"]
            
            p_name = f"{base_p['name']} {random.choice(variations)} ({random.choice(color_vars)})"
            # Slightly vary price and stock
            p_price = max(10, base_p['price'] + random.uniform(-50, 50))
            
            matching_vendors = [v for v in vendor_objs if v["company"] in [vend["company"] for vend in vendors_pool if vend["category"] == base_p["category"]]]
            vendor = random.choice(matching_vendors) if matching_vendors else random.choice(vendor_objs)
            
            p_dict = Product(
                name=p_name,
                category=base_p["category"],
                brand=base_p["brand"],
                price=round(p_price, 2),
                stock=random.randint(0, 1000),
                low_stock_threshold=20,
                vendor_id=vendor["_id"],
                vendor_name=vendor["company"],
                description=f"Premium {p_name} - High-performance gear tailored for {base_p['category']} enthusiasts. {base_p['brand']} quality guaranteed.",
                status="active",
                variants=[
                    Variant(id="v1", name="Color", options=color_vars[:3]),
                    Variant(id="v2", name="Size", options=["S", "M", "L", "XL"] if base_p["category"] == "Fashion" else ["Standard", "Large"])
                ],
                rating=round(random.uniform(3.5, 5.0), 1),
                popularity_score=random.randint(50, 100),
                tags=[base_p["category"].lower(), base_p["brand"].lower(), "best-seller"]
            ).model_dump()
            p_dict['_id'] = str(uuid.uuid4())
            collections['products'].insert_one(p_dict)
            product_objs.append(p_dict)


        # 4. Orders & Transactions
        for _ in range(50):
            u_idx = random.randint(1, len(user_objs)-1)
            p_idx = random.randint(0, len(product_objs)-1)
            user = user_objs[u_idx]
            prod = product_objs[p_idx]
            
            order_id = str(uuid.uuid4())
            order_date = datetime.now() - timedelta(days=random.randint(0, 30))
            
            # Create Order
            order_dict = Order(
                user_id=user["_id"],
                user_name=user["name"],
                items=[OrderItem(
                    product_id=prod["_id"],
                    product_name=prod["name"],
                    quantity=1,
                    price=prod["price"]
                )],
                total_amount=prod["price"],
                order_status=random.choice(["pending", "shipped", "delivered", "delivered", "delivered"]),
                payment_method=random.choice(["Credit Card", "PayPal", "Apple Pay"]),
                payment_status=random.choice(["completed", "completed", "completed", "pending"]),
                shipping_address=user["address"],
                created_at=order_date
            ).model_dump()
            order_dict["_id"] = order_id
            collections['orders'].insert_one(order_dict)
            
            # Create Transaction
            transaction_dict = Transaction(
                order_id=order_id,
                user_id=user["_id"],
                user_name=user["name"],
                amount=prod["price"],
                method=random.choice(["Stripe", "PayPal", "Apple Pay"]),
                status="success" if order_dict["payment_status"] == "completed" else "processing",
                timestamp=order_date
            ).model_dump()
            transaction_dict["_id"] = str(uuid.uuid4())
            collections['transactions'].insert_one(transaction_dict)

        return {
            "vendors": len(vendor_objs),
            "products": len(product_objs),
            "users": len(user_objs),
            "orders": 50,
            "transactions": 50
        }
