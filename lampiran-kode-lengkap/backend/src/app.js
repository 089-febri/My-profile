
import express from "express";

export function createApp({ db, jwtSecret, allowedOrigin }) {
  const app = express();

  app.use(express.json());

  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, PATCH, DELETE, OPTIONS"
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization"
    );

    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }

    next();
  });

  app.get("/api/v1/health", async (req, res) => {
    try {
      await db.$queryRaw`SELECT 1`;

      res.json({
        status: "ok",
        database: "connected"
      });
    } catch (error) {
      res.status(500).json({
        status: "error",
        database: "disconnected"
      });
    }
  });

  return app;
}
