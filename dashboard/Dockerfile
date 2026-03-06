FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the application
COPY . .

# Expose the default Next.js port
EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]
