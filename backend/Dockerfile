# Node.js 20 LTS - yüngül Alpine versiyası (kiçik image ölçüsü üçün)
FROM node:20-alpine

WORKDIR /app

# Əvvəlcə yalnız package.json-u kopyala ki, Docker layer cache-dən yararlansın
COPY package.json ./
RUN npm install --omit=dev

# Qalan bütün kodu kopyala
COPY src ./src

# Cloud Run avtomatik olaraq PORT env variable-ını verir (default 8080)
ENV PORT=8080
EXPOSE 8080

CMD ["node", "src/server.js"]
