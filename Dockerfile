# Etapa de build común
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --legacy-peer-deps
COPY . .

# Etapa de desarrollo
FROM build AS dev
CMD ["npm", "run", "start"]

# Etapa de producción
FROM build AS prod-builder
RUN npm run build -- --configuration=production

FROM node:20-alpine AS prod
WORKDIR /app
RUN npm install -g http-server
COPY --from=prod-builder /app/dist/base-front /app
EXPOSE 8080
CMD ["http-server", "-p", "8080"]
