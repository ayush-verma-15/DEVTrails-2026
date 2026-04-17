# Build stage
FROM node:18-alpine as build-stage

WORKDIR /app

# Copy package management
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build the project
RUN npm run build

# Production stage
FROM nginx:stable-alpine as production-stage

# Copy build artifacts to Nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
