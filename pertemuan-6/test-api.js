
const BASE_URL = "http://localhost:3000";

async function testAPI() {
  console.log("=== MULAI PENGUJIAN API ===\n");

  const tests = [
    {
      nama: "GET halaman utama",
      url: "/",
      method: "GET",
      expected: 200,
    },
    {
      nama: "GET daftar jadwal",
      url: "/jadwal",
      method: "GET",
      expected: 200,
    },
    {
      nama: "GET daftar peserta",
      url: "/peserta",
      method: "GET",
      expected: 200,
    },
    {
      nama: "POST data tidak valid",
      url: "/peserta",
      method: "POST",
      body: { jadwalId: "abc", userId: 2 },
      expected: 400,
    },
    {
      nama: "POST pendaftaran duplikat",
      url: "/peserta",
      method: "POST",
      body: { jadwalId: 1, userId: 2 },
      expected: 409,
    },
  ];

  let berhasil = 0;

  for (const test of tests) {
    try {
      const response = await fetch(BASE_URL + test.url, {
        method: test.method,
        headers: { "Content-Type": "application/json" },
        body: test.body ? JSON.stringify(test.body) : undefined,
      });

      const status = response.status;

      if (status === test.expected) {
        console.log(`[BERHASIL] ${test.nama} - HTTP ${status}`);
        berhasil++;
      } else {
        console.log(
          `[GAGAL] ${test.nama} - Harapan: ${test.expected}, Hasil: ${status}`
        );
      }
    } catch (error) {
      console.log(`[ERROR] ${test.nama}: ${error.message}`);
    }
  }

  console.log("\n=== HASIL PENGUJIAN ===");
  console.log(`Berhasil: ${berhasil}/${tests.length}`);
  console.log(`Gagal: ${tests.length - berhasil}/${tests.length}`);
}

testAPI();
