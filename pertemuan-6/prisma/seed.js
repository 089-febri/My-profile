
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // 1. Membuat 3 akun pengguna
  const admin = await prisma.user.upsert({
    where: { nim: "ADMIN001" },
    update: {},
    create: {
      nim: "ADMIN001",
      nama: "Administrator",
      passwordHash: "admin123",
      role: "ADMIN",
    },
  });

  const mahasiswa1 = await prisma.user.upsert({
    where: { nim: "2024520089" },
    update: {},
    create: {
      nim: "2024520089",
      nama: "Mahasiswa Satu",
      passwordHash: "mhs123",
      role: "MAHASISWA",
    },
  });

  const mahasiswa2 = await prisma.user.upsert({
    where: { nim: "2024520090" },
    update: {},
    create: {
      nim: "2024520090",
      nama: "Mahasiswa Dua",
      passwordHash: "mhs123",
      role: "MAHASISWA",
    },
  });

  // 2. Membuat 6 jadwal kelas
  const daftarJadwal = [
    { judul: "Pemrograman Web", kapasitas: 2 },
    { judul: "Basis Data", kapasitas: 3 },
    { judul: "Pemrograman Mobile", kapasitas: 2 },
    { judul: "Kecerdasan Buatan", kapasitas: 3 },
    { judul: "Jaringan Komputer", kapasitas: 2 },
    { judul: "Rekayasa Perangkat Lunak", kapasitas: 3 },
  ];

  const jadwal = [];

  for (const item of daftarJadwal) {
    const hasil = await prisma.jadwal.upsert({
      where: { id: daftarJadwal.indexOf(item) + 1 },
      update: item,
      create: item,
    });
    jadwal.push(hasil);
  }

  // 3. Membuat 2 pendaftaran peserta
  await prisma.peserta.upsert({
    where: {
      jadwalId_userId: {
        jadwalId: jadwal[0].id,
        userId: mahasiswa1.id,
      },
    },
    update: {},
    create: {
      jadwalId: jadwal[0].id,
      userId: mahasiswa1.id,
    },
  });

  await prisma.peserta.upsert({
    where: {
      jadwalId_userId: {
        jadwalId: jadwal[1].id,
        userId: mahasiswa2.id,
      },
    },
    update: {},
    create: {
      jadwalId: jadwal[1].id,
      userId: mahasiswa2.id,
    },
  });

  console.log("Seeding berhasil!");
  console.log("3 akun pengguna, 6 jadwal, dan 2 pendaftaran dibuat.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
