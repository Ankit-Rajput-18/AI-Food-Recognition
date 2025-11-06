#!/bin/bash

#########################################
# AI Food Recognition - Setup Script
# Version: 1.0.0
# Description: Automated setup for the entire application
#########################################

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}ℹ ${NC}$1"
}

log_success() {
    echo -e "${GREEN}✓${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

log_error() {
    echo -e "${RED}✗${NC} $1"
}

# Print header
print_header() {
    echo -e "${GREEN}"
    echo "╔════════════════════════════════════════════════════════╗"
    echo "║     AI FOOD RECOGNITION - SETUP SCRIPT v1.0.0         ║"
    echo "║     Smart Cooking Assistant Setup Automation          ║"
    echo "╚════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
}

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    local all_good=true
    
    # Check Node.js
    if command_exists node; then
        NODE_VERSION=$(node -v)
        log_success "Node.js installed: $NODE_VERSION"
    else
        log_error "Node.js is not installed. Please install Node.js 16+ from https://nodejs.org/"
        all_good=false
    fi
    
    # Check npm
    if command_exists npm; then
        NPM_VERSION=$(npm -v)
        log_success "npm installed: $NPM_VERSION"
    else
        log_error "npm is not installed"
        all_good=false
    fi
    
    # Check Python
    if command_exists python3; then
        PYTHON_VERSION=$(python3 --version)
        log_success "Python installed: $PYTHON_VERSION"
    else
        log_error "Python 3 is not installed. Please install Python 3.8+ from https://www.python.org/"
        all_good=false
    fi
    
    # Check pip
    if command_exists pip3; then
        PIP_VERSION=$(pip3 --version)
        log_success "pip installed: $PIP_VERSION"
    else
        log_error "pip3 is not installed"
        all_good=false
    fi
    
    # Check MongoDB (optional)
    if command_exists mongod; then
        MONGO_VERSION=$(mongod --version | head -n 1)
        log_success "MongoDB installed: $MONGO_VERSION"
    else
        log_warning "MongoDB not found locally. Will use Docker or remote MongoDB."
    fi
    
    # Check Docker (optional)
    if command_exists docker; then
        DOCKER_VERSION=$(docker --version)
        log_success "Docker installed: $DOCKER_VERSION"
    else
        log_warning "Docker not installed. Docker deployment will not be available."
    fi
    
    if [ "$all_good" = false ]; then
        log_error "Please install missing prerequisites and run this script again."
        exit 1
    fi
    
    log_success "All prerequisites met!"
    echo ""
}

# Setup Frontend
setup_frontend() {
    log_info "Setting up Frontend..."
    
    cd frontend || exit
    
    # Install dependencies
    log_info "Installing frontend dependencies..."
    npm install
    
    if [ $? -eq 0 ]; then
        log_success "Frontend dependencies installed successfully!"
    else
        log_error "Failed to install frontend dependencies"
        exit 1
    fi
    
    # Create .env if not exists
    if [ ! -f .env ]; then
        log_info "Creating frontend .env file..."
        cat > .env << EOL
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=AI Food Recognition
EOL
        log_success ".env file created"
    else
        log_warning ".env file already exists, skipping..."
    fi
    
    cd ..
    echo ""
}

# Setup Backend
setup_backend() {
    log_info "Setting up Backend..."
    
    cd backend || exit
    
    # Create virtual environment
    log_info "Creating Python virtual environment..."
    python3 -m venv venv
    
    # Activate virtual environment
    source venv/bin/activate 2>/dev/null || . venv/Scripts/activate 2>/dev/null
    
    # Upgrade pip
    log_info "Upgrading pip..."
    pip install --upgrade pip
    
    # Install dependencies
    log_info "Installing backend dependencies..."
    pip install -r requirements.txt
    
    if [ $? -eq 0 ]; then
        log_success "Backend dependencies installed successfully!"
    else
        log_error "Failed to install backend dependencies"
        exit 1
    fi
    
    # Create .env if not exists
    if [ ! -f .env ]; then
        log_info "Creating backend .env file..."
        cat > .env << EOL
FLASK_APP=run.py
FLASK_ENV=development
SECRET_KEY=$(python3 -c 'import secrets; print(secrets.token_hex(32))')
MONGODB_URI=mongodb://localhost:27017/
DATABASE_NAME=ai_food_db
UPLOAD_FOLDER=uploads
MAX_CONTENT_LENGTH=16777216
MODEL_PATH=ml_models/food_model.h5
EOL
        log_success ".env file created with secure secret key"
    else
        log_warning ".env file already exists, skipping..."
    fi
    
    # Create uploads directory
    mkdir -p uploads
    mkdir -p ml_models
    mkdir -p data
    
    log_success "Backend directories created"
    
    cd ..
    echo ""
}

# Setup Database
setup_database() {
    log_info "Setting up Database..."
    
    # Check if MongoDB is running
    if command_exists mongod; then
        log_info "Checking MongoDB connection..."
        
        # Try to connect to MongoDB
        mongo --eval "db.version()" >/dev/null 2>&1
        
        if [ $? -eq 0 ]; then
            log_success "MongoDB is running"
            
            # Import seed data (optional)
            read -p "Do you want to import seed data? (y/n): " -n 1 -r
            echo
            if [[ $REPLY =~ ^[Yy]$ ]]; then
                log_info "Importing seed data..."
                mongoimport --db ai_food_db --collection recipes --file database/seed/seed_data.json --jsonArray
                log_success "Seed data imported"
            fi
        else
            log_warning "MongoDB is not running. Please start MongoDB manually or use Docker."
        fi
    else
        log_warning "MongoDB not installed. Using Docker or configure remote MongoDB."
    fi
    
    echo ""
}

# Create necessary files
create_files() {
    log_info "Creating additional configuration files..."
    
    # Create .gitkeep for uploads folder
    touch backend/uploads/.gitkeep
    
    # Create nginx config directory (for Docker)
    mkdir -p nginx
    
    log_success "Additional files created"
    echo ""
}

# Run tests
run_tests() {
    read -p "Do you want to run tests? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        log_info "Running tests..."
        
        # Frontend tests
        log_info "Running frontend tests..."
        cd frontend
        npm test -- --watchAll=false
        cd ..
        
        # Backend tests
        log_info "Running backend tests..."
        cd backend
        source venv/bin/activate 2>/dev/null || . venv/Scripts/activate 2>/dev/null
        python -m pytest tests/ -v
        cd ..
        
        log_success "Tests completed"
    fi
    echo ""
}

# Print next steps
print_next_steps() {
    echo -e "${GREEN}"
    echo "╔════════════════════════════════════════════════════════╗"
    echo "║              SETUP COMPLETED SUCCESSFULLY!             ║"
    echo "╚════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
    echo ""
    echo -e "${BLUE}��� Next Steps:${NC}"
    echo ""
    echo "1️⃣  Start MongoDB (if not running):"
    echo "   ${YELLOW}mongod${NC}"
    echo ""
    echo "2️⃣  Start Backend Server:"
    echo "   ${YELLOW}cd backend${NC}"
    echo "   ${YELLOW}source venv/bin/activate${NC}  (or venv\\Scripts\\activate on Windows)"
    echo "   ${YELLOW}python run.py${NC}"
    echo ""
    echo "3️⃣  Start Frontend Server (in new terminal):"
    echo "   ${YELLOW}cd frontend${NC}"
    echo "   ${YELLOW}npm start${NC}"
    echo ""
    echo "4️⃣  Access Application:"
    echo "   Frontend: ${GREEN}http://localhost:3000${NC}"
    echo "   Backend:  ${GREEN}http://localhost:5000${NC}"
    echo ""
    echo -e "${BLUE}��� Docker Alternative:${NC}"
    echo "   ${YELLOW}docker-compose up -d${NC}"
    echo ""
    echo -e "${BLUE}��� Documentation:${NC}"
    echo "   - API Docs: ${GREEN}docs/API_DOCUMENTATION.md${NC}"
    echo "   - User Manual: ${GREEN}docs/USER_MANUAL.md${NC}"
    echo "   - Testing Report: ${GREEN}docs/TESTING_REPORT.md${NC}"
    echo ""
    echo -e "${GREEN}Happy Coding! ���${NC}"
}

# Main execution
main() {
    print_header
    check_prerequisites
    setup_frontend
    setup_backend
    setup_database
    create_files
    run_tests
    print_next_steps
}

# Run main function
main
