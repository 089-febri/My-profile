const path = require("path");
require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

console.log("JWT_SECRET terbaca:", Boolean(process.env.JWT_SECRET));

const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// Akun khusus untuk pengujian praktikum
const users = [
  {
    id: 1,
    nim: "2024520089",
    name: "M.FEBRI DWIDANASAPUTRA",
    password: "febri123",
    role: "PARTICIPANT",
  },
];

// Endpoint login
app.post("/auth/login", (req, res) => {
  const { nim, password } = req.body;

  const user = users.find(
    (item) => item.nim === nim && item.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "NIM atau password salah",
    });
  }

  const token = jwt.sign(
    {
      sub: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login berhasil",
    token,
  });
});

// Middleware autentikasi
function requireAuth(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token tidak ditemukan",
    });
  }

  const token = authorization.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Token tidak valid",
    });
  }
}

// Endpoint profil yang dilindungi JWT
app.get("/auth/me", requireAuth, (req, res) => {
  res.json({
    message: "Akses profil berhasil",
    user: req.user,
  });
});

// Menjalankan server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
