
FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev --no-audit --no-fund \
    --proxy=http://http.docker.internal:3128 \
    --https-proxy=http://http.docker.internal:3128

COPY app.js server.js ./

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
