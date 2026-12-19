
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fixturesPath = path.join(__dirname, "fixtures.json");

const fixtures = JSON.parse(
  fs.readFileSync(fixturesPath, "utf-8")
);

export async function seedDemo(db) {
  await db.$transaction(async (tx) => {
    const userIds = new Map();

    for (const user of fixtures.users) {
      const passwordHash = await bcrypt.hash(user.password, 10);

      const savedUser = await tx.user.upsert({
        where: { nim: user.nim },
        update: {},
        create: {
          nim: user.nim,
          nama: user.nama,
          passwordHash,
          role: user.role
        }
      });

      userIds.set(user.nim, savedUser.id);
    }

    for (const jadwal of fixtures.jadwal) {
      await tx.jadwal.upsert({
        where: { id: jadwal.id },
        update: {},
        create: jadwal
      });
    }

    for (const peserta of fixtures.peserta) {
      const userId = userIds.get(peserta.nim);

      if (!userId) {
        throw new Error(`User ${peserta.nim} tidak ditemukan`);
      }

      const existing = await tx.peserta.findUnique({
        where: {
          jadwalId_userId: {
            jadwalId: peserta.jadwalId,
            userId
          }
        }
      });

      if (existing) continue;

      const jumlahPeserta = await tx.peserta.count({
        where: { jadwalId: peserta.jadwalId }
      });

      const jadwal = await tx.jadwal.findUnique({
        where: { id: peserta.jadwalId }
      });

      if (!jadwal) {
        throw new Error(`Jadwal ${peserta.jadwalId} tidak ditemukan`);
      }

      if (jumlahPeserta < jadwal.kapasitas) {
        await tx.peserta.create({
          data: {
            jadwalId: peserta.jadwalId,
            userId
          }
        });
      }
    }
  });
}
