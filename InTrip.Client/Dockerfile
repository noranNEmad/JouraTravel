# Stage 1: Build React (Pinned Alpine + layer cache + non-root)
FROM node:20.20-alpine AS build
WORKDIR /app
RUN chown node:node /app

USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .
RUN npm run build

# Stage 2: Serve with non-root Nginx (Pinned Alpine)
FROM nginxinc/nginx-unprivileged:1.28-alpine

COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html
COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf

USER nginx
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
