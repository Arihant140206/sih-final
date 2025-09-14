#!/bin/bash

# Health Record Management System - Frontend Setup Script
# This script sets up the React frontend application

echo "🏥 Health Record Management System - Frontend Setup"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version $NODE_VERSION is too old. Please upgrade to v16 or higher."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create environment file
echo ""
echo "⚙️  Setting up environment configuration..."

if [ ! -f .env ]; then
    cp env.example .env
    echo "✅ Created .env file from template"
    echo "📝 Please update .env file with your API endpoints and keys"
else
    echo "ℹ️  .env file already exists, skipping creation"
fi

# Create necessary directories
echo ""
echo "📁 Creating necessary directories..."
mkdir -p public/images
mkdir -p src/assets/images
echo "✅ Directories created"

# Display next steps
echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your API endpoints:"
echo "   - VITE_API_BASE_URL=http://localhost:5000"
echo "   - VITE_ML_API_URL=http://localhost:5001"
echo ""
echo "2. Start the development server:"
echo "   npm run dev"
echo ""
echo "3. Open your browser and navigate to:"
echo "   http://localhost:3000"
echo ""
echo "4. Use demo credentials to login:"
echo "   Phone: Any 10-digit number"
echo "   OTP: 123456"
echo ""
echo "📚 For more information, see README.md"
echo ""
echo "🚀 Happy coding!"
