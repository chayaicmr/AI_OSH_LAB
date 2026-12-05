#!/usr/bin/env bash

# Clear error messages on exit routes
set -e

echo "==============================================================================="
echo "PRIVACY AND CONFIDENTIALITY DISCLAIMER & TERMS OF USE"
echo "==============================================================================="
echo "1. This software suite operates completely LOCALLY on your network."
echo "2. NO patient data, DICOM files, or reports are sent to any external server or cloud."
echo "3. We do NOT collect telemetry or usage data."
echo "4. You are responsible for ensuring compliance regarding local machine security."
echo "==============================================================================="
read -p "Type Y to accept these terms and continue: " accept
if [[ "$accept" != "Y" && "$accept" != "y" ]]; then
    echo "Terms rejected. Exiting..."
    exit 1
fi

echo "Terms accepted. Launching..."

# Automated runtime validation check pass
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not present in the current shell environment path."
    exit 1
fi

echo ""
echo "==================================================="
echo "    Pusher App - Startup Script"
echo "==================================================="
echo ""
echo "[1/2] Installing dependencies for Pusher App..."
# Preventatively unlock local permission masks dynamically
chmod -R +w pusher-app 2>/dev/null || true

npm install --no-audit --no-fund --prefix pusher-app --engine-strict=false

echo "[2/2] Starting the Pusher App..."
echo ""
echo "The Pusher App will be available at: http://localhost:3002"
echo "Leave this window open to keep the server running."
echo "Press Ctrl+C to stop."
echo ""

(sleep 4 && (open "http://localhost:3002" || xdg-open "http://localhost:3002")) &
npm run dev --prefix pusher-app
