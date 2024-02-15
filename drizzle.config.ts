import type { Config } from 'drizzle-kit';

export default {
  schema: './src/schemas/*',
  out: './drizzle',
  driver: 'pg',
  dbCredentials: {
    connectionString: process.env.NEON_URL as string,
  }  
} satisfies Config;


