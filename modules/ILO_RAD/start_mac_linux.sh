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

while true; do
    echo "==================================================="
    echo "    PulmoView: ILO Radiograph Suite - Startup Menu"
    echo "==================================================="
    echo "Select operational profile role:"
    echo "[1] Viewer (Interpreter / Doctor)"
    echo "[2] Pusher (Image Sender / X-Ray Tech)"
    read -p "Enter 1 or 2: " role
    
    if [ "$role" = "1" ]; then
        echo "Starting VIEWER Application..."
        # Preventatively unlock local permission masks dynamically
        chmod -R +w viewer-app 2>/dev/null || true
        
        npm install --no-audit --no-fund --prefix viewer-app --engine-strict=false
        (sleep 5 && (open "http://localhost:3000" || xdg-open "http://localhost:3000")) &
        npm run dev --prefix viewer-app
        break
    elif [ "$role" = "2" ]; then
        echo "Starting PUSHER Application..."
        chmod -R +w pusher-app 2>/dev/null || true
        
        npm install --no-audit --no-fund --prefix pusher-app --engine-strict=false
        (sleep 4 && (open "http://localhost:3002" || xdg-open "http://localhost:3002")) &
        npm run dev --prefix pusher-app
        break
    else
        echo "Invalid input option select routine. Retry."
    fi
done
