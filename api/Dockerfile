FROM node:20-alpine
WORKDIR /app
COPY api/ ./
RUN npm install --omit=dev
EXPOSE 10000
CMD ["node", "server.js"]