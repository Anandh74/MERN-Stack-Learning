# Use the official Node.js image as a base image
FROM node:20-alpine

# Set the working directory in the container
WORKDIR /app

# Install git so the container can clone repos or run git commands
# RUN apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/*
# Copy package.json and package-lock.json to the container
COPY . .

# CMD ["npm", "run", "dev"]
