FROM node:22-alpine

WORKDIR /app

COPY package*.json
run npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/main.js"]