# 1. Build the React app
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Vite bakes this in at build time. Empty = use /api, which nginx forwards to the API.
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# 2. Serve it with nginx
FROM nginx:stable-alpine
# Where nginx forwards /api requests (runtime setting, no trailing slash)
ENV API_URL=http://server:3000
# Lets nginx look up API_URL per request, using the container's own DNS
ENV NGINX_ENTRYPOINT_LOCAL_RESOLVERS=1
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=5 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
