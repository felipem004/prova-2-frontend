FROM node:25
WORKDIR /app
COPY package*.json ./
COPY _web.js ./
RUN npm install -g nodemon && npm install
ENTRYPOINT ["nodemon", "_web.js"]
