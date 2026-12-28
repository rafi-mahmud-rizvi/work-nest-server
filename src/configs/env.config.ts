import { config } from "dotenv";
config({ path: `.env.${process.env.NODE_ENV || "development"}.local` });
export const {
  NODE_ENV,
  PORT,
  BASE_PATH,
  DB_URI,
  SESSION_SECRET,
  SESSION_EXPIRES_IN,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_CALLBACK_URL,
  CLIENT_URL,
  CLIENT_GOOGLE_CALLBACK_URL,
} = process.env;
