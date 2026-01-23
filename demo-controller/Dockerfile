# Use Playwright base image which includes browsers
FROM mcr.microsoft.com/playwright:v1.40.0-jammy

WORKDIR /app

# Install dependencies for better-sqlite3
RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Ensure public folder exists and has correct permissions
RUN ls -la public/ || echo "No public folder"
ENV NODE_ENV=production

# Expose port
EXPOSE 3002

# Start the server
CMD ["npm", "start"]
