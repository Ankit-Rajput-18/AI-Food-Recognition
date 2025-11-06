#!/bin/bash
echo "=========================================="
echo "  AI FOOD RECOGNITION - COMPLETE PROJECT"
echo "=========================================="
echo ""

echo "í³ ROOT STRUCTURE:"
ls -lah | grep -E '^d|README|LICENSE|\.gitignore'
echo ""

echo "=========================================="
echo "í¾¨ FRONTEND (React + Vite)"
echo "=========================================="
echo ""
echo "Config Files:"
ls -1 frontend/*.{html,json,js} 2>/dev/null
echo ""
echo "Pages:"
find frontend/src/pages -name "*.jsx" | sed 's|frontend/src/pages/|  â”œâ”€â”€ |'
echo ""
echo "Components:"
find frontend/src/components -type d | sed 's|frontend/src/components|  â”œâ”€â”€ components|' | head -10
echo ""

echo "=========================================="
echo "âš™ï¸  BACKEND (Python + ML)"
echo "=========================================="
echo ""
echo "Backend Structure:"
find backend -maxdepth 2 -type f -name "*.py" -o -name "*.json" | grep -v venv | sed 's|backend/|  â”œâ”€â”€ |'
echo ""

echo "=========================================="
echo "í·„ï¸  DATABASE"
echo "=========================================="
echo ""
find database -type f | sed 's|database/|  â”œâ”€â”€ |'
echo ""

echo "=========================================="
echo "í³š DOCS"
echo "=========================================="
echo ""
find docs -type f 2>/dev/null | sed 's|docs/|  â”œâ”€â”€ |'
echo ""

echo "=========================================="
echo "í·  ML MODELS"
echo "=========================================="
echo ""
find backend/ml_models -type f | grep -v venv | sed 's|backend/ml_models/|  â”œâ”€â”€ |'
echo ""

echo "=========================================="
echo "í³Š PROJECT SUMMARY"
echo "=========================================="
echo ""
echo "Frontend Pages: $(find frontend/src/pages -name "*.jsx" | wc -l)"
echo "Components: $(find frontend/src/components -name "*.jsx" | wc -l)"
echo "Backend Files: $(find backend -name "*.py" | grep -v venv | wc -l)"
echo "Database Schemas: $(find database/schemas -name "*.js" 2>/dev/null | wc -l)"
echo ""

