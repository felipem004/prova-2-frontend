FROM node:25
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY _worker.js ./
COPY app/ ./app/
COPY bootstrap/ ./bootstrap/
COPY database/ ./database/
COPY utils/ ./utils/
ENTRYPOINT ["node", "_worker.js"]
