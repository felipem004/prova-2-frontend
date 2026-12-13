FROM node:25
WORKDIR /app
COPY package*.json ./
COPY _worker.js ./
RUN npm install -g nodemon && npm install
ENTRYPOINT ["nodemon", "_worker.js"]
