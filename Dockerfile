FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm cache clean --force && \
    rm -rf node_modules && \
    npm ci

COPY . .

EXPOSE 3003
