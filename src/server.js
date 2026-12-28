import express from "express";
import cors from "cors";
import session from "cookie-session";

import { NODE_ENV, SESSION_SECRET } from "./configs/env.config.ts";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    name: "session",
    keys: [SESSION_SECRET],
    secure: NODE_ENV === "production",
  }),
);
