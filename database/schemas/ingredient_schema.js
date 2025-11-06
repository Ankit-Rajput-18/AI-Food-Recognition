/**
 * Ingredient Schema for MongoDB
 * AI Food Recognition Application
 * 
 * @description Ingredient master data for recipe management
 * @version 1.0.0
 */

const ingredientSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "category", "created_at"],
      properties: {
        _id: {
          bsonType: "objectId",
          description: "Unique ingredient identifier"
        },
        name: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100,
          description: "Ingredient name"
        },
        name_variations: {
          bsonType: "array",
          items: { bsonType: "string" },
          description: "Alternative names for the ingredient"
        },
        category: {
          bsonType: "string",
          enum: ["Vegetable", "Fruit", "Grain", "Dairy", "Meat", "Seafood", "Spice", "Herb", "Condiment", "Oil", "Sweetener", "Other"],
          description: "Ingredient category"
        },
        sub_category: {
          bsonType: "string",
          description: "Sub-category for more specific classification"
        },
        description: {
          bsonType: "string",
          maxLength: 500,
          description: "Ingredient description"
        },
        common_units: {
          bsonType: "array",
          items: { 
            enum: ["g", "kg", "ml", "l", "cup", "tbsp", "tsp", "piece", "pinch", "bunch", "handful"]
          },
          description: "Common measurement units"
        },
        nutrition_per_100g: {
          bsonType: "object",
          properties: {
            calories: { bsonType: "double" },
            protein: { bsonType: "double" },
            carbohydrates: { bsonType: "double" },
            fat: { bsonType: "double" },
            fiber: { bsonType: "double" },
            sugar: { bsonType: "double" },
            sodium: { bsonType: "double" },
            vitamins: {
              bsonType: "object",
              properties: {
                vitamin_a: { bsonType: "double" },
                vitamin_c: { bsonType: "double" },
                vitamin_d: { bsonType: "double" },
                vitamin_e: { bsonType: "double" }
              }
            },
            minerals: {
              bsonType: "object",
              properties: {
                calcium: { bsonType: "double" },
                iron: { bsonType: "double" },
                magnesium: { bsonType: "double" },
                potassium: { bsonType: "double" }
              }
            }
          },
          description: "Nutritional information per 100g"
        },
        allergens: {
          bsonType: "array",
          items: {
            enum: ["Dairy", "Eggs", "Fish", "Shellfish", "Tree Nuts", "Peanuts", "Wheat", "Soy", "Gluten"]
          },
          description: "Allergen information"
        },
        dietary_tags: {
          bsonType: "array",
          items: {
            enum: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Nut-Free", "Keto-Friendly", "Low-Carb", "High-Protein"]
          },
          description: "Dietary compatibility"
        },
        storage_instructions: {
          bsonType: "string",
          description: "How to store the ingredient"
        },
        shelf_life: {
          bsonType: "object",
          properties: {
            duration: { bsonType: "int" },
            unit: { enum: ["days", "weeks", "months", "years"] }
          },
          description: "Shelf life information"
        },
        season: {
          bsonType: "array",
          items: {
            enum: ["Spring", "Summer", "Fall", "Winter", "Year-Round"]
          },
          description: "Seasonal availability"
        },
        origin: {
          bsonType: "string",
          description: "Geographic origin"
        },
        image_url: {
          bsonType: "string",
          description: "Ingredient image URL"
        },
        substitutes: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              ingredient_id: { bsonType: "objectId" },
              ratio: { bsonType: "double" },
              notes: { bsonType: "string" }
            }
          },
          description: "Substitute ingredients"
        },
        average_price: {
          bsonType: "object",
          properties: {
            amount: { bsonType: "double" },
            currency: { bsonType: "string", default: "INR" },
            unit: { bsonType: "string" }
          },
          description: "Average market price"
        },
        is_organic: {
          bsonType: "bool",
          default: false,
          description: "Organic certification status"
        },
        created_at: {
          bsonType: "date",
          description: "Record creation timestamp"
        },
        updated_at: {
          bsonType: "date",
          description: "Last update timestamp"
        },
        is_active: {
          bsonType: "bool",
          default: true,
          description: "Active status"
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
};

// Indexes
const ingredientIndexes = [
  { key: { name: 1 }, unique: true, name: "name_unique_index" },
  { key: { category: 1 }, name: "category_index" },
  { key: { dietary_tags: 1 }, name: "dietary_tags_index" },
  { key: { allergens: 1 }, name: "allergens_index" },
  { key: { name: "text", description: "text" }, name: "text_search_index" }
];

module.exports = { ingredientSchema, ingredientIndexes };
