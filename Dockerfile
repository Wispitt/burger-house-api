FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN corepack enable && corepack prepare pnpm@11.24.0 --activate

RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 3001

CMD ["sh", "-c", "pnpm exec sequelize-cli db:migrate && pnpm start"]