
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const jadwalId = 4;

  try {
    // Pastikan jadwal masih kosong
    const jumlah = await prisma.peserta.count({
      where: { jadwalId },
    });

    if (jumlah !== 0) {
      throw new Error("Jadwal 4 tidak kosong. Pengujian dibatalkan.");
    }

    // Batasi kapasitas menjadi 1 untuk simulasi
    await prisma.jadwal.update({
      where: { id: jadwalId },
      data: { kapasitas: 1 },
    });

    console.log("Memulai dua pendaftaran secara bersamaan...");

    const hasil = await Promise.all([
      fetch("http://localhost:3000/peserta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jadwalId, userId: 2 }),
      }),
      fetch("http://localhost:3000/peserta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jadwalId, userId: 3 }),
      }),
    ]);

    for (let i = 0; i < hasil.length; i++) {
      console.log(`Respons mahasiswa ${i + 1}:`, hasil[i].status);
      console.log(await hasil[i].json());
    }

    const total = await prisma.peserta.count({
      where: { jadwalId },
    });

    console.log("Total peserta setelah pengujian:", total);
    console.log("Kapasitas jadwal:", 1);
  } finally {
    // Kembalikan kapasitas jadwal ke nilai awal
    await prisma.jadwal.update({
      where: { id: jadwalId },
      data: { kapasitas: 3 },
    });

    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Pengujian gagal:", error);
  process.exitCode = 1;
});
