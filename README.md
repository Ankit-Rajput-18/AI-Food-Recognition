🍽️ AI-Based Food Recognition and Recommendation System
License
Status

A comprehensive AI-powered web application that recognizes food from images, provides personalized dish suggestions, and guides users through step-by-step cooking recipes.

📋 Table of Contents
Overview

Features

Technology Stack

Prerequisites

Installation & Setup

Project Structure

Usage Guide

Workflow

Team Roles

Contributing

License

Contact

🎯 Overview
The AI-Based Food Recognition and Recommendation System is an innovative web application that combines artificial intelligence, machine learning, and modern web development to revolutionize how users interact with food. Whether you're looking to identify a dish from a photo, get personalized meal suggestions, or learn how to cook a specific recipe, this application provides a seamless and intelligent solution.

This project demonstrates the integration of cutting-edge AI/ML technologies with a professional web interface, making it suitable for academic and professional portfolios.

✨ Features
1. Food Recognition (AI Model)
Upload an image of any food item

AI model (TensorFlow + Keras) automatically detects and identifies the dish

Instant results with dish details

Example: Upload pizza image → System detects "Pizza"

2. AI Food Suggestion
Smart "AI Suggest" button on the homepage

Input your mood or preferred cuisine type (e.g., "spicy dinner" or "something sweet")

System recommends the best dish based on trained AI data and preferences

Personalized recommendations tailored to user input

3. Cook With Me
Dedicated "Cook With Me" feature for guided cooking

Enter dish name and desired number of servings

System generates:

Complete ingredient list with exact quantities

Step-by-step cooking instructions

Customized for the specified serving size

Example: "Butter Paneer, 4 servings" → Full recipe for 4 people

4. Search & Explore Food
Beautiful, interactive homepage displaying multiple food items (similar to Swiggy/Zomato)

Real-time search functionality to discover dishes

Explore and browse food options effortlessly

🛠️ Technology Stack
Component	Technology	Purpose
Frontend	React.js	Interactive UI, search functionality, responsive homepage
Backend	Flask	RESTful APIs, data handling, AI model integration
AI/ML	TensorFlow, Keras	Food image recognition and classification
Data Processing	Pandas, NumPy	Data manipulation and preprocessing
Database	MongoDB	Store recipes, suggestions, user queries, and data
Version Control	Git	Collaborative development
📦 Prerequisites
Before you begin, ensure you have the following installed:

Python 3.8+ - Download

Node.js & npm 14+ - Download

MongoDB - Download

Git - Download

Visual Studio Code (Recommended) - Download

Recommended VS Code Extensions:
Python

Pylance

ES7 React/Redux/GraphQL/React-Native Snippets

Prettier - Code formatter

MongoDB for VS Code

Thunder Client (for API testing)

🚀 Installation & Setup
Step 1: Clone the Repository
bash
git clone https://github.com/yourusername/food-recognition-app.git
cd food-recognition-app
Step 2: Backend Setup (Flask)
Navigate to the backend directory and install dependencies:

bash
cd backend
python -m venv venv
On Windows:

bash
venv\Scripts\activate
On macOS/Linux:

bash
source venv/bin/activate
Install required packages:

bash
pip install -r requirements.txt
Configure MongoDB connection in config.py:

python
MONGODB_URI = "mongodb://localhost:27017/food_recognition"
Start the Flask server:

bash
python app.py
The backend will run on http://localhost:5000

Step 3: Frontend Setup (React.js)
Navigate to the frontend directory:

bash
cd ../frontend
npm install
Start the React development server:

bash
npm start
The frontend will automatically open at http://localhost:3000

Step 4: MongoDB Setup
Ensure MongoDB is running:

bash
# On Windows
mongod

# On macOS (using Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
Verify MongoDB is running:

bash
mongo
📁 Project Structure
text
food-recognition-app/
│
├── backend/
│   ├── app.py                 # Flask main application
│   ├── config.py              # Configuration settings
│   ├── requirements.txt        # Python dependencies
│   ├── models/
│   │   └── food_recognition.h5  # Trained AI model
│   ├── routes/
│   │   ├── recognition.py     # Food recognition endpoints
│   │   ├── suggestion.py      # AI suggestion endpoints
│   │   └── recipe.py          # Recipe endpoints
│   └── utils/
│       ├── db_helper.py       # MongoDB utilities
│       └── preprocessing.py   # Data preprocessing
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.js        # Homepage component
│   │   │   ├── Recognition.js # Food recognition component
│   │   │   ├── Suggestion.js  # AI suggestion component
│   │   │   └── Recipe.js      # Recipe display component
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
│
├── README.md                  # This file
└── .gitignore
📖 Usage Guide
1. Explore the Homepage
Visit http://localhost:3000

Browse available food items

Use the search bar to find specific dishes

2. Recognize Food from Image
Click on "Food Recognition"

Upload an image of your food

Wait for AI model to detect and identify the dish

View detailed information about the recognized food

3. Get AI Suggestions
Click the "AI Suggest" button

Enter your mood or food preference (e.g., "spicy", "sweet", "light lunch")

Receive personalized dish recommendations

Click on suggested dish for more details

4. Cook With Me
Click the "Cook With Me" button

Enter dish name (e.g., "Butter Paneer")

Specify number of servings

View complete ingredients list and step-by-step instructions

Follow along while cooking

🔄 Workflow
text
1. User Access
   └─> Opens Homepage → Views food options, search bar, AI Suggest & Cook With Me buttons

2. AI Suggestions Flow
   └─> User enters mood/preference → Backend processes via AI model → Frontend displays recommendations

3. Cook With Me Flow
   └─> User inputs dish name + servings → Backend queries recipes → Calculates ingredients → Returns full recipe

4. Food Recognition Flow
   └─> User uploads image → Image sent to backend → AI model predicts dish → Results displayed

5. Data Flow
   └─> Frontend → Backend APIs (Flask) → MongoDB (fetch/store data) → AI Model Processing → Response to Frontend
👥 Team Roles
Name	Role	Responsibilities
Ankit	Backend & AI Model	Build and train AI model, develop Flask APIs, MongoDB integration
Paras	Frontend Developer	Design UI/UX, implement React components, integrate APIs, search functionality
Aniket	Database Manager	Design MongoDB schema, manage collections (Users, Recipes, Ingredients), optimize queries
Vishwas	Testing & Documentation	QA testing, API testing, documentation, user manual creation
🤝 Contributing
Contributions are welcome! To contribute to this project:

Fork the Repository

bash
git clone https://github.com/yourusername/food-recognition-app.git
Create a Feature Branch

bash
git checkout -b feature/YourFeatureName
Make Your Changes

Write clean, well-commented code

Follow PEP 8 for Python and Airbnb style guide for JavaScript

Test Thoroughly

Test both frontend and backend functionality

Ensure no breaking changes

Commit Your Changes

bash
git add .
git commit -m "Add description of your changes"
Push to Your Branch

bash
git push origin feature/YourFeatureName
Create a Pull Request

Provide a clear description of changes

Reference any related issues

📝 License
This project is for educational and non-commercial purposes.

For usage, distribution, or commercial inquiries, please contact the project authors.

📧 Contact
For questions, support, or feature requests, please reach out:

Email: info@foodai.dev

GitHub Issues: Open an Issue

Project Maintainer: [Your Name/Contact]

🙏 Acknowledgments
TensorFlow & Keras for the powerful AI/ML framework

MongoDB for reliable database management

Flask and React communities for excellent documentation

Team Members for collaborative effort and dedication

📚 Additional Resources
Flask Documentation

React Official Docs

TensorFlow Guide

MongoDB Manual

Made with ❤️ by the Food Recognition Team

Last Updated: November 2025