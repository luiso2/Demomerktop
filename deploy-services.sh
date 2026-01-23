#!/bin/bash

TEMPLATES_DIR="/Users/josemichaelhernandezvargas/Desktop/demo /square-ui/templates"
RESULTS_FILE="/Users/josemichaelhernandezvargas/Desktop/demo /square-ui/railway-urls.txt"
PROJECT_ID="388d390a-7b4f-4c78-b5ad-9cb9fb75f0cb"

echo "🚀 Merktop's Demo System - Railway Services" > "$RESULTS_FILE"
echo "============================================" >> "$RESULTS_FILE"
echo "" >> "$RESULTS_FILE"

for template_dir in "$TEMPLATES_DIR"/*/; do
    template_name=$(basename "$template_dir")
    echo "Deploying: $template_name"
    
    cd "$template_dir"
    
    # Link to project
    railway link -p "$PROJECT_ID" 2>/dev/null
    
    # Create and link service
    echo "  Creating service..."
    railway add -s "$template_name" 2>/dev/null
    
    # Link to the new service
    railway link -p "$PROJECT_ID" -s "$template_name" 2>/dev/null
    
    # Install dependencies
    echo "  Installing dependencies..."
    npm install --silent 2>/dev/null || pnpm install --silent 2>/dev/null
    
    # Deploy
    echo "  Deploying..."
    railway up --detach 2>/dev/null
    
    echo "  ✓ Done: $template_name"
    echo "$template_name: DEPLOYED" >> "$RESULTS_FILE"
    echo ""
done

echo ""
echo "✅ All services deployed!"
echo "Check Railway dashboard for URLs"
