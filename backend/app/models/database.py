from pymongo import MongoClient
from app.config import Config
import os

class Database:
    def __init__(self):
        self.client = None
        self.db = None
        
    def connect(self):
        """Connect to MongoDB"""
        try:
            self.client = MongoClient(Config.MONGODB_URI)
            self.db = self.client[Config.DATABASE_NAME]
            print("Connected to MongoDB")
        except Exception as e:
            print(f"Error connecting to MongoDB: {e}")
    
    def get_collection(self, name):
        """Get a collection"""
        if self.db is None:
            self.connect()
        return self.db[name]
    
    def close(self):
        """Close connection"""
        if self.client:
            self.client.close()

# Global database instance
db = Database()

# Collections
def get_recipes_collection():
    return db.get_collection('recipes')

def get_users_collection():
    return db.get_collection('users')

def get_ingredients_collection():
    return db.get_collection('ingredients')
