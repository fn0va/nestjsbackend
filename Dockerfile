# common base
FROM node:22-alpine as base
WORKDIR /app
COPY package*.json ./

# dev
FROM base as development
RUN npm ci
COPY . .
CMD ["npm", "run", "start:dev"]

# builder for prod
FROM development as builder
RUN npm run build

# prod
FROM base as production
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/main.js"]