FROM node:24.16.0

WORKDIR /app


COPY package*.json ./
COPY tsconfig.json ./
RUN npm install

COPY src /app/src


EXPOSE 3000

CMD ["npm", "run", "dev"]