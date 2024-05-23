FROM node:20-alpine AS base

WORKDIR /src
COPY package*.json /
EXPOSE 3000

FROM base AS production
# ENV NODE_ENV=production
RUN npm ci
COPY . /
CMD ["npm", "run", "start"]

FROM base AS dev
# ENV NODE_ENV=development
RUN npm install -g nodemon && npm install
COPY . /
CMD ["npm", "run", "dev"]