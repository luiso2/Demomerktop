#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

TEMPLATES_DIR="$(dirname "$0")/templates"
RESULTS_FILE="$(dirname "$0")/railway-urls.txt"

echo "🚀 Merktop's Demo System - Railway Deploy" > "$RESULTS_FILE"
echo "==========================================" >> "$RESULTS_FILE"
echo "" >> "$RESULTS_FILE"

for template_dir in "$TEMPLATES_DIR"/*/; do
    template_name=$(basename "$template_dir")
    echo -e "${YELLOW}Deploying: $template_name${NC}"
    
    cd "$template_dir"
    
    # Install dependencies
    echo "  Installing dependencies..."
    npm install --silent 2>/dev/null
    
    # Initialize Railway project
    echo "  Creating Railway project..."
    railway init --name "merktop-$template_name" -y 2>/dev/null
    
    # Deploy
    echo "  Deploying to Railway..."
    railway up --detach 2>/dev/null
    
    # Get the domain
    DOMAIN=$(railway domain 2>/dev/null | grep -o 'https://[^"]*' | head -1)
    
    if [ -n "$DOMAIN" ]; then
        echo -e "${GREEN}  ✓ Deployed: $DOMAIN${NC}"
        echo "$template_name: $DOMAIN" >> "$RESULTS_FILE"
    else
        echo -e "${RED}  ✗ Could not get domain${NC}"
        echo "$template_name: PENDING" >> "$RESULTS_FILE"
    fi
    
    echo ""
done

echo ""
echo -e "${GREEN}Deploy complete! URLs saved to: railway-urls.txt${NC}"
