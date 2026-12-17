#!/data/data/com.termux/files/usr/bin/bash
# Run Autonomous Ops Agent natively on Android (Termux) — ZERO laptop needed!
set -e

echo "Installing Termux dependencies (Python, Git, Node.js)..."
pkg update -y
pkg install -y python git nodejs-lts

echo "Installing Python bridge dependencies..."
pip install --upgrade pip
pip install -r ops-stack/bridge/requirements.txt pytest

if [ ! -f "build/index.html" ]; then
  echo "Building OpenHands Mobile UI..."
  npm ci
  npm run build
fi

echo "Starting Autonomous Ops Agent on your Android phone..."
echo "Open Chrome on your phone and go to: http://localhost:8765/mobile"
PORT=8765 python ops-stack/bridge/main.py
