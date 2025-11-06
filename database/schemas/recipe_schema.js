/**
 * Recipe Schema for MongoDB
 * AI Food Recognition Application
 * 
 * @description Recipe data model with ingredients, steps, and metadata
 * @version 1.0.0
 */

const recipeSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "cuisine", "ingredients", "steps", "created_at"],
      properties: {
        _id: {
          bsonType: "objectId",
          description: "Unique recipe identifier"
        },
        name: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100,
          description: "Recipe name"
        },
        slug: {
          bsonType: "string",
          description: "URL-friendly recipe name"
        },
        description: {
          bsonType: "string",
          maxLength: 1000,
          description: "Recipe description"
        },
        cuisine: {
          bsonType: "string",
          description: "Cuisine type (e.g., Indian, Italian, Chinese)"
        },
        category: {
          bsonType: "string",
          enum: ["Breakfast", "Lunch", "Dinner", "Snack", "Dessert", "Beverage"],
          description: "Meal category"
        },
        difficulty: {
          bsonType: "string",
          enum: ["Easy", "Medium", "Hard"],
          description: "Cooking difficulty level"
        },
        prep_time: {
          bsonType: "object",
          properties: {
            value: { bsonType: "int", minimum: 0 },
            unit: { enum: ["minutes", "hours"] }
          },
          description: "Preparation time"
        },
        cook_time: {
          bsonType: "object",
          properties: {
            value: { bsonType: "int", minimum: 0 },
            unit: { enum: ["minutes", "hours"] }
          },
          description: "Cooking time"
        },
        total_time: {
          bsonType: "object",
          properties: {
            value: { bsonType: "int", minimum: 0 },
            unit: { enum: ["minutes", "hours"] }
          },
          description: "Total time (prep + cook)"
        },
        servings: {
          bsonType: "int",
          minimum: 1,
          maximum: 50,
          description: "Number of servings"
        },
        ingredients: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["name", "quantity", "unit"],
            properties: {
              name: { bsonType: "string" },
              quantity: { bsonType: "double" },
              unit: { bsonType: "string" },
              notes: { bsonType: "string" },
              optional: { bsonType: "bool", default: false }
            }
          },
          description: "List of ingredients"
        },
        steps: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["step_number", "instruction"],
            properties: {
              step_number: { bsonType: "int" },
              instruction: { bsonType: "string" },
              time_estimate: { bsonType: "int" },
              image_url: { bsonType: "string" },
              tips: { bsonType: "string" }
            }
          },
          description: "Cooking steps"
        },
        nutrition: {
          bsonType: "object",
          properties: {
            calories: { bsonType: "double" },
            protein: { bsonType: "double" },
            carbohydrates: { bsonType: "double" },
            fat: { bsonType: "double" },
            fiber: { bsonType: "double" },
            sugar: { bsonType: "double" },
            sodium: { bsonType: "double" }
          },
          description: "Nutritional information per serving"
        },
        tags: {
          bsonType: "array",
          items: { bsonType: "string" },
          description: "Recipe tags for categorization"
        },
        dietary_info: {
          bsonType: "array",
          items: {
            enum: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Nut-Free", "Keto", "Low-Carb", "High-Protein"]
          },
          description: "Dietary information"
        },
        images: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              url: { bsonType: "string" },
              alt_text: { bsonType: "string" },
              is_primary: { bsonType: "bool" }
            }
          },
          description: "Recipe images"
        },
        video_url: {
          bsonType: "string",
          description: "Video tutorial URL"
        },
        rating: {
          bsonType: "object",
          properties: {
            average: { bsonType: "double", minimum: 0, maximum: 5 },
            count: { bsonType: "int", minimum: 0 }
          },
          description: "Recipe rating"
        },
        reviews: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              user_id: { bsonType: "objectId" },
              rating: { bsonType: "int", minimum: 1, maximum: 5 },
              comment: { bsonType: "string" },
              created_at: { bsonType: "date" }
            }
          },
          description: "User reviews"
        },
        popularity_score: {
          bsonType: "int",
          minimum: 0,
          description: "Recipe popularity based on views and saves"
        },
        view_count: {
          bsonType: "int",
          minimum: 0,
          default: 0,
          description: "Number of times recipe viewed"
        },
        save_count: {
          bsonType: "int",
          minimum: 0,
          default: 0,
          description: "Number of times recipe saved"
        },
        created_by: {
          bsonType: "objectId",
          description: "User ID who created the recipe"
        },
        created_at: {
          bsonType: "date",
          description: "Recipe creation timestamp"
        },
        updated_at: {
          bsonType: "date",
          description: "Last update timestamp"
        },
        is_published: {
          bsonType: "bool",
          default: false,
          description: "Publication status"
        },
        is_verified: {
          bsonType: "bool",
          default: false,
          description: "Verification status by admin"
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
};

// Indexes for optimal performance
const recipeIndexes = [
  { key: { name: 1 }, name: "name_index" },
  { key: { slug: 1 }, unique: true, name: "slug_unique_index" },
  { key: { cuisine: 1 }, name: "cuisine_index" },
  { key: { category: 1 }, name: "category_index" },
  { key: { difficulty: 1 }, name: "difficulty_index" },
  { key: { tags: 1 }, name: "tags_index" },
  { key: { dietary_info: 1 }, name: "dietary_info_index" },
  { key: { "rating.average": -1 }, name: "rating_index" },
  { key: { popularity_score: -1 }, name: "popularity_index" },
  { key: { created_at: -1 }, name: "created_at_index" },
  { key: { name: "text", description: "text", tags: "text" }, name: "text_search_index" }
];

module.exports = { recipeSchema, recipeIndexes };
