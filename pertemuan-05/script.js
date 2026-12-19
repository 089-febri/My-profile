
// ===================================
// KONFIGURASI API
// ===================================

const API_URL = "https://xxxxxxxx.mockapi.io/api/v1/barang";

// Mengambil elemen HTML
const form = document.getElementById("barangForm");
const barangList = document.getElementById("barangList");
const loading = document.getElementById("loading");

let dataBarang = [];

// ===================================
// READ - MENAMPILKAN DATA BARANG
// ===================================

async function loadBarang() {
    loading.textContent = "Memuat data...";
    barangList.replaceChildren();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Gagal mengambil data API");
        }

        dataBarang = await response.json();

        tampilkanBarang();
        hitungStatistik();

        loading.textContent = dataBarang.length
            ? ""
            : "Belum ada data barang.";

    } catch (error) {
        loading.textContent = "Error: " + error.message;
        console.error(error);
    }
}

// ===================================
// MENAMPILKAN DATA KE TABEL
// ===================================

function tampilkanBarang() {
    barangList.replaceChildren();

    dataBarang.forEach((barang, index) => {
        const row = document.createElement("tr");

        const values = [
            index + 1,
            barang.nama,
            barang.kategori,
            formatRupiah(barang.harga),
            barang.stok,
            barang.deskripsi || "-"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "-";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editBarang(barang.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => hapusBarang(barang.id));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        barangList.appendChild(row);
    });
}

// ===================================
// FORMAT RUPIAH
// ===================================

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(angka));
}

// ===================================
// STATISTIK BARANG
// ===================================

function hitungStatistik() {
    document.getElementById("totalBarang").textContent =
        dataBarang.length;

    const totalStok = dataBarang.reduce(
        (total, barang) => total + Number(barang.stok || 0),
        0
    );

    document.getElementById("totalStok").textContent = totalStok;
}

// ===================================
// CREATE - TAMBAH BARANG
// UPDATE - EDIT BARANG
// ===================================

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("barangId").value;

    const barang = {
        nama: document.getElementById("nama").value.trim(),
        kategori: document.getElementById("kategori").value,
        harga: Number(document.getElementById("harga").value),
        stok: Number(document.getElementById("stok").value),
        deskripsi: document.getElementById("deskripsi").value.trim()
    };

    if (!barang.nama || !barang.kategori ||
        barang.harga < 0 || barang.stok < 0) {
        alert("Periksa kembali data barang!");
        return;
    }

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Menyimpan...";

    try {
        let response;

        if (id) {
            // UPDATE DATA
            response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(barang)
            });
        } else {
            // CREATE DATA
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(barang)
            });
        }

        if (!response.ok) {
            throw new Error("Gagal menyimpan data");
        }

        alert(id
            ? "Data barang berhasil diperbarui!"
            : "Data barang berhasil ditambahkan!");

        form.reset();
        resetForm();
        await loadBarang();

    } catch (error) {
        alert(error.message);
        console.error(error);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Simpan Barang";
    }
});

// ===================================
// MENGAMBIL DATA UNTUK DIEDIT
// ===================================

function editBarang(id) {
    const barang = dataBarang.find(
        item => String(item.id) === String(id)
    );

    if (!barang) return;

    document.getElementById("barangId").value = barang.id;
    document.getElementById("nama").value = barang.nama;
    document.getElementById("kategori").value = barang.kategori;
    document.getElementById("harga").value = barang.harga;
    document.getElementById("stok").value = barang.stok;
    document.getElementById("deskripsi").value = barang.deskripsi || "";

    document.getElementById("formTitle").textContent = "Edit Data Barang";
    document.getElementById("submitBtn").textContent = "Update Barang";
    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ===================================
// DELETE - HAPUS BARANG
// ===================================

async function hapusBarang(id) {
    const konfirmasi = confirm(
        "Apakah kamu yakin ingin menghapus barang ini?"
    );

    if (!konfirmasi) return;

    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Gagal menghapus data");
        }

        alert("Data barang berhasil dihapus!");

        await loadBarang();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

// ===================================
// RESET FORM
// ===================================

function resetForm() {
    document.getElementById("barangId").value = "";
    document.getElementById("formTitle").textContent =
        "Tambah Data Barang";

    document.getElementById("submitBtn").textContent =
        "Simpan Barang";

    document.getElementById("cancelBtn").hidden = true;
}

// Tombol batal edit
document.getElementById("cancelBtn").addEventListener("click", function() {
    form.reset();
    resetForm();
});

// ===================================
// MENJALANKAN APLIKASI
// ===================================

loadBarang();
