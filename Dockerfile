FROM node:20.19.5-alpine3.21

WORKDIR /home/app

COPY package-lock.json package-lock.json
COPY package.json package.json
RUN npm install

COPY index.js index.js

EXPOSE 8000

CMD [ "npm","start" ]