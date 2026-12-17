
const express = require("express");
const { PrismaClient, Prisma } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Halaman utama untuk mengecek server
app.get("/", (req, res) => {
  res.json({
    message: "Backend API Pendaftaran Peserta berjalan!",
  });
});

// Menampilkan semua jadwal beserta jumlah peserta
app.get("/jadwal", async (req, res) => {
  try {
    const jadwal = await prisma.jadwal.findMany({
      include: {
        _count: {
          select: { peserta: true },
        },
      },
    });

    res.json(jadwal);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data jadwal." });
  }
});

// Mendaftarkan mahasiswa ke jadwal
app.post("/peserta", async (req, res) => {
  const { jadwalId, userId } = req.body;

  if (!Number.isInteger(jadwalId) || !Number.isInteger(userId)) {
    return res.status(400).json({
      message: "jadwalId dan userId harus berupa angka.",
    });
  }

  try {
    const hasil = await prisma.$transaction(
      async (tx) => {
        const jadwal = await tx.jadwal.findUnique({
          where: { id: jadwalId },
        });

        if (!jadwal) {
          throw new Error("JADWAL_TIDAK_DITEMUKAN");
        }

        const user = await tx.user.findUnique({
          where: { id: userId },
        });

        if (!user || user.role !== "MAHASISWA") {
          throw new Error("MAHASISWA_TIDAK_VALID");
        }

        const sudahTerdaftar = await tx.peserta.findUnique({
          where: {
            jadwalId_userId: { jadwalId, userId },
          },
        });

        if (sudahTerdaftar) {
          throw new Error("SUDAH_TERDAFTAR");
        }

        const jumlahPeserta = await tx.peserta.count({
          where: { jadwalId },
        });

        if (jumlahPeserta >= jadwal.kapasitas) {
          throw new Error("KAPASITAS_PENUH");
        }

        return await tx.peserta.create({
          data: { jadwalId, userId },
        });
      },
      {
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      }
    );

    res.status(201).json({
      message: "Pendaftaran berhasil.",
      data: hasil,
    });
  } catch (error) {
    const pesan = error.message;

    const status = {
      JADWAL_TIDAK_DITEMUKAN: 404,
      MAHASISWA_TIDAK_VALID: 400,
      SUDAH_TERDAFTAR: 409,
      KAPASITAS_PENUH: 409,
    }[pesan];

    if (status) {
      return res.status(status).json({ message: pesan });
    }

    if (error.code === "P2034") {
      return res.status(409).json({
        message: "Transaksi bentrok. Silakan coba pendaftaran kembali.",
      });
    }

    console.error(error);
    res.status(500).json({ message: "Terjadi kesalahan pada server." });
  }
});
// Menampilkan daftar peserta
app.get("/peserta", async (req, res) => {
  try {
    const peserta = await prisma.peserta.findMany({
      include: {
        user: {
          select: {
            nim: true,
            nama: true,
          },
        },
        jadwal: {
          select: {
            judul: true,
          },
        },
      },
    });

    res.json(peserta);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Gagal mengambil data peserta.",
    });
  }
});
// Menjalankan server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
