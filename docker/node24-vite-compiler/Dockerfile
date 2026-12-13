FROM node:24
WORKDIR /app
COPY package*.json ./
COPY resources/ ./resources/
COPY docker/node24-vite-compiler/vite.config.js ./
RUN npm install && npm install -g vite
ENTRYPOINT ["vite", "build", "--watch"]
