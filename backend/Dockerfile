FROM node:20-alpine

WORKDIR /app

# Install openssl and libc compatibility for Prisma engine
RUN apk add --no-cache openssl libc6-compat

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install

COPY . .

RUN npx prisma generate

EXPOSE 5000

CMD ["sh", "-c", "npx prisma db push && node src/server.js"]
