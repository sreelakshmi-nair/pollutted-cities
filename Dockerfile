FROM node:18-alpine
RUN mkdir -p /usr/src/node-app && chown -R node:node /usr/src/node-app
WORKDIR /src/node-app
COPY package*.json ./
USER node
RUN npm ci
COPY --chown=node:node . .
RUN npm run build
EXPOSE 3002