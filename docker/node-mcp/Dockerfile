FROM node:25
WORKDIR /app
COPY package*.json ./
COPY _mcp.js ./
RUN npm install -g nodemon && npm install
ENTRYPOINT ["nodemon", "_mcp.js"]
