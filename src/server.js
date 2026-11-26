import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const origins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((o) => o.trim());

app.use(cors({ origin: origins }));

app.get("/", (_req, res) => {
  res.send("hello");
});

app.get("/api/name", (_req, res) => {
  res.json({ name: "eypatch wizard" });
});

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, db: "up" });
  } catch (err) {
    res.status(503).json({ ok: false, db: "down", error: err.message });
  }
});

app.listen(port, () => {
  console.log(`wizard api listening on http://localhost:${port}`);
});
