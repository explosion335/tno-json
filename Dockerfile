FROM node:20-alpine AS base

WORKDIR /src
COPY package*.json /
EXPOSE 3000

FROM base AS prod
ENV NODE_ENV=production
RUN npm ci --ignore-scripts
COPY ./src /src
CMD ["node", "bin/www"]

FROM base AS dev
ENV NODE_ENV=development
RUN npm install -g nodemon && npm install
COPY . /
CMD ["nodemon", "bin/www"]