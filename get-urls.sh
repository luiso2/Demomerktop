#!/bin/bash

PROJECT_ID="388d390a-7b4f-4c78-b5ad-9cb9fb75f0cb"
TEMPLATES_DIR="/Users/josemichaelhernandezvargas/Desktop/demo /square-ui/templates"

echo "🔗 Railway Service URLs"
echo "========================"

for template_dir in "$TEMPLATES_DIR"/*/; do
    service_name=$(basename "$template_dir")
    
    # Link to service
    railway link -p "$PROJECT_ID" -s "$service_name" 2>/dev/null
    
    # Generate domain if not exists
    railway domain 2>/dev/null
    
    # Get the domain
    DOMAIN=$(railway domain 2>&1 | grep -o 'https://[^"]*' | head -1)
    
    if [ -n "$DOMAIN" ]; then
        echo "$service_name: $DOMAIN"
    fi
done
