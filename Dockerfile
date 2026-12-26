
# Use Node.js official image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy application source
COPY src ./src

# Application port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
