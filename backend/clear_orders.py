from database import DatabaseManager

def clear_data():
    db_manager = DatabaseManager("mongodb://localhost:27017", "ecommerce_db")
    db = db_manager.db
    
    # Empty orders and transactions
    db.orders.delete_many({})
    db.transactions.delete_many({})
    
    print("Sucessfully emptied all orders and transactions.")

if __name__ == "__main__":
    clear_data()
