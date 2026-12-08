import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import app from "./app.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const dist = path.resolve(__dirname, "../../client/dist");

if (fs.existsSync(dist)) {
  app.use(express.static(dist));

  app.get("*", (_req, res) => {
    res.sendFile(path.join(dist, "index.html"));
  });
}

const port = Number(process.env.PORT) || 5000;
const host = "0.0.0.0";

// पहले HTTP server start करें
const server = app.listen(port, host, () => {
  console.log(`FurniHome server started on port ${port}`);
});

// Database connection अलग से करें
connectDB()
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
  });

server.on("error", (err) => {
  console.error("Server startup error:", err.message);
});
