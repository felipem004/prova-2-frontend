FROM node:24
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY resources/ ./resources/
COPY docker/node24-vite-compiler/vite.config.js ./vite.config.js
COPY tsconfig.json ./
ENTRYPOINT ["npx", "vite", "build", "--config", "vite.config.js"]
