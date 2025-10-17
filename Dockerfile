# Multi-stage build for production
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY client/package*.json ./client/

# Install dependencies
RUN npm install
RUN cd client && npm install

# Copy source code
COPY . .

# Run quality checks
RUN npm run lint
RUN npm test

# Build frontend
RUN npm run build

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Copy only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Build server
RUN npm run build:server

# Copy built server and frontend
COPY --from=build /app/server/dist ./server/dist
COPY --from=build /app/client/build ./client/build

# Create production server with static file serving
RUN echo "const { NestFactory } = require('@nestjs/core'); const { AppModule } = require('./server/dist/app.module'); const express = require('express'); const path = require('path'); async function bootstrap() { const app = await NestFactory.create(AppModule); app.enableCors(); app.setGlobalPrefix('api'); app.use(express.static(path.join(__dirname, 'client/build'))); app.getHttpAdapter().get('*', (req, res) => { if (!req.path.startsWith('/api')) res.sendFile(path.join(__dirname, 'client/build/index.html')); }); await app.listen(3001); } bootstrap();" > serve.js

EXPOSE 3001

CMD ["node", "serve.js"]