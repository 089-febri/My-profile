
import "dotenv/config";
import { db } from "../src/db.js";
import { seedDemo } from "./seed-data.js";

try {
  await seedDemo(db);

  console.log(
    "Data fiktif siap: 3 akun, 6 jadwal (ID 1001–1006), dan contoh pendaftaran."
  );
} catch (error) {
  console.error("Seeding gagal:", error);
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
