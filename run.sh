#!/bin/bash
# Quick start script for Tetris game

echo "🎮 Tetris Oyunu Başlatılıyor..."
echo ""

# Check if venv exists
if [ ! -d "venv" ]; then
    echo "📦 Virtual environment oluşturuluyor..."
    python3 -m venv venv
fi

# Activate venv
echo "🔧 Virtual environment aktif ediliyor..."
source venv/bin/activate

# Install requirements if needed
echo "📥 Gerekli paketler kontrol ediliyor..."
pip install -q -r requirements.txt

# Run the app
echo "🚀 Uygulama başlatılıyor..."
echo ""
echo "Oyunu açmak için tarayıcınızda şu adresi açın:"
echo "👉 http://localhost:5000"
echo ""
echo "Durdurmak için CTRL+C basın"
echo ""

python app.py

