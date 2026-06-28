# ---- Base Stage ----
FROM node:18-alpine AS base
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# ---- Production Stage ----
FROM node:18-alpine
WORKDIR /app

COPY --from=base /app/node_modules ./node_modules
COPY . .

EXPOSE 5000

CMD ["node", "index.js"]
