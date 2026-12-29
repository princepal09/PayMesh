import {z} from "zod"

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number(),
  DATABASE_URL: z.string(),
  APP_NAME: z.string(),
  API_PREFIX: z.string(),
  JWT_ACCESS_SECRET: z.string(),
   JWT_REFRESH_SECRET: z.string(),
   JWT_ACCESS_EXPIRES_IN: z.coerce.number(),
  JWT_REFRESH_EXPIRES_IN: z.coerce.number(),
  SALT_ROUNDS: z.coerce.number(),
  LOG_LEVEL: z.string(),
  FRONTEND_URL:z.string()

})

export type Env = z.infer<typeof envSchema>;
