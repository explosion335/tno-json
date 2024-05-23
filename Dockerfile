# Base image with the necessary dependencies
FROM node:20-alpine AS base
WORKDIR /src
COPY package*.json ./

# Dependencies installation stage
FROM base AS deps
RUN npm ci

# Build stage
FROM deps AS build
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS production
WORKDIR /src
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production
COPY --from=build /src/dist ./dist
EXPOSE 3000
CMD ["npm", "run", "start"]

# Development stage
FROM deps AS dev
WORKDIR /src
ENV NODE_ENV=development
RUN npm install -g nodemon
COPY . .
CMD ["npm", "run", "dev"]
