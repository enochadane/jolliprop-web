import type { Config } from "drizzle-kit";

export default {
  schema: "./src/schemas/*",
  out: "./drizzle",
  driver: 'pg',
  dbCredentials: {
    connectionString: 'postgresql://wocketships:Axw9Hp4nICkZ@ep-tight-scene-a5k5hdz7.us-east-2.aws.neon.tech/jolliprop?sslmode=require',
  }  
} satisfies Config;