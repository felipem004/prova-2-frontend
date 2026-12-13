FROM node:25
WORKDIR /app
COPY package*.json ./
COPY _websocket.js ./
RUN npm install -g nodemon && npm install
ENTRYPOINT ["nodemon", "_websocket.js"]
