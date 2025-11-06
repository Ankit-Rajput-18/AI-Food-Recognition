/**
 * User Schema for MongoDB
 * AI Food Recognition Application
 * 
 * @description User data model for storing user information and preferences
 * @version 1.0.0
 */

const userSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "username", "created_at"],
      properties: {
        _id: {
          bsonType: "objectId",
          description: "Unique user identifier"
        },
        username: {
          bsonType: "string",
          minLength: 3,
          maxLength: 50,
          description: "Username must be between 3-50 characters"
        },
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
          description: "Valid email address required"
        },
        password_hash: {
          bsonType: "string",
          description: "Hashed password for security"
        },
        profile: {
          bsonType: "object",
          properties: {
            full_name: { bsonType: "string" },
            avatar_url: { bsonType: "string" },
            bio: { bsonType: "string", maxLength: 500 },
            dietary_preference: {
              enum: ["Vegetarian", "Non-Vegetarian", "Vegan", "Gluten-Free", "Keto"],
              description: "User's dietary preference"
            },
            favorite_cuisines: {
              bsonType: "array",
              items: { bsonType: "string" },
              description: "List of favorite cuisines"
            }
          }
        },
        preferences: {
          bsonType: "object",
          properties: {
            theme: {
              enum: ["light", "dark"],
              default: "light"
            },
            language: {
              bsonType: "string",
              default: "en"
            },
            notifications_enabled: {
              bsonType: "bool",
              default: true
            }
          }
        },
        saved_recipes: {
          bsonType: "array",
          items: { bsonType: "objectId" },
          description: "Array of saved recipe IDs"
        },
        search_history: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              query: { bsonType: "string" },
              timestamp: { bsonType: "date" }
            }
          }
        },
        recognition_history: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              dish_name: { bsonType: "string" },
              confidence: { bsonType: "double" },
              timestamp: { bsonType: "date" },
              image_url: { bsonType: "string" }
            }
          }
        },
        created_at: {
          bsonType: "date",
          description: "Account creation timestamp"
        },
        updated_at: {
          bsonType: "date",
          description: "Last update timestamp"
        },
        last_login: {
          bsonType: "date",
          description: "Last login timestamp"
        },
        is_active: {
          bsonType: "bool",
          default: true,
          description: "Account status"
        },
        email_verified: {
          bsonType: "bool",
          default: false,
          description: "Email verification status"
        }
      }
    }
  },
  validationLevel: "moderate",
  validationAction: "warn"
};

// Indexes for optimal query performance
const userIndexes = [
  { key: { email: 1 }, unique: true, name: "email_unique_index" },
  { key: { username: 1 }, unique: true, name: "username_unique_index" },
  { key: { created_at: -1 }, name: "created_at_index" },
  { key: { "profile.dietary_preference": 1 }, name: "dietary_preference_index" }
];

module.exports = { userSchema, userIndexes };
