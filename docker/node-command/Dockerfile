FROM node:25
WORKDIR /app
COPY package*.json ./
COPY _command.js ./
RUN npm install -g nodemon && npm install
ENTRYPOINT ["node", "_command.js"]
