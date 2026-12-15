FROM node:25
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY _web.js ./
COPY app/ ./app/
COPY bootstrap/ ./bootstrap/
COPY database/ ./database/
COPY routes/ ./routes/
COPY utils/ ./utils/
ENTRYPOINT ["node", "_web.js"]
