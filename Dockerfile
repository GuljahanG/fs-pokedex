FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

COPY app.js ./
COPY dist/ ./dist/
USER node
EXPOSE 5001
CMD ["node", "app.js"]
