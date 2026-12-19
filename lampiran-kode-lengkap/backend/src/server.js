
import "dotenv/config";
import { createApp } from "./app.js";
import { db } from "./db.js";

const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET === "GANTI_DENGAN_SECRET_ACAK") {
  throw new Error("JWT_SECRET belum dikonfigurasi di file .env");
}

const app = createApp({
  db,
  jwtSecret: JWT_SECRET,
  allowedOrigin: process.env.ALLOWED_ORIGIN || "http://localhost:5173"
});

await db.$connect();

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend berjalan di http://localhost:${PORT}`);
});

async function shutdown() {
  console.log("Mematikan server...");

  server.close(async () => {
    await db.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
