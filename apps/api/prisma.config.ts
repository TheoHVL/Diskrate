import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // Not required by `prisma generate`, so it may be undefined in that case.
    url: process.env.DATABASE_URL,
  },
});
