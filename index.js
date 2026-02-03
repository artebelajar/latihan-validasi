import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

// --- HELPER FUNCTIONS ---

function cekNama(nama) {
  if (!nama) return "nama wajib diisi";
  if (nama.length > 50) return "nama maksimal 50 karakter";

  //logic cek minimal 3 kata (pisahkan berdasarkan spasi)
  const jumlahKata = nama.trim().split(" ").length;
  if (jumlahKata < 3) return "nama harus minimal 3 kata (lengkap)";

  return null; // null berarti tidak ada error
}

function cekNomorHP(nomor) {
  if (!nomor) return "nomor HP wajib diisi";

  const strNomor = String(nomor); //pastika jadi string dulu

  //cek panjang
  if (strNomor.length < 10 || strNomor.length > 12) {
    return "nomor HP harus 10-12 digit";
  }

  //cek apakah angka semua (Looping manual atau isNan)
  //cara sederhana tanpa regex:
  if (isNaN(strNomor)) {
    return "nomor HP harus berupa angka";
  }

  return null;
}

function cekEmail(email) {
  if (!email) return "email wajib diisi";
  if (!email.includes("@")) return "email harus valid (mengandung @)";
  return null;
}

function cekTahun(tahun) {
  if (!tahun) return "tahun wajib diisi";
  const strTahun = String(tahun);
  if (strTahun.length !== 4) return "tahun harus 4 digit";
  if (isNaN(strTahun)) return "tahun harus angka";
  return null;
}

// --- MAIN ROUTE ---

app.post("/api/register-santri", async (c) => {
  try {
    const body = await c.req.json();
    //tampung semua error dalam array
    let errors = [];

    // 1.validasi nama
    const errNama = cekNama(body.nama);
    if (errNama) errors.push(errNama);

    // 2.validasi nomor HP
    const errNomor = cekNomorHP(body.nomor_hp);
    if (errNomor) errors.push(errNomor);

    // 3.validasi email
    const errEmail = cekEmail(body.email);
    if (errEmail) errors.push(errEmail);

    // 4.validasi tahun masuk
    const errTahun = cekTahun(body.tahun_masuk);
    if (errTahun) errors.push(errTahun);

    //5.validasi simple lainnya
    if (!body.alamat) errors.push("alamat wajib diisi");
    if (!body.kodepos) errors.push("kodepos wajib diisi");
    if (!body.usia) errors.push("usia wajib diisi");

    //keputusan final
    if (errors.length > 0) {
      //jika ada error, jangan diproses! kembalikan errornya.
      return c.json(
        {
          status: "gagal",
          pesan: "data tidak valid",
          daftar_error: errors,
        },
        400,
      );
    }

    //jika array errors kosong, berarti aman.
    return c.json({
      status: "sukses",
      pesan: "alhamdhullilah, data santri valid dan diterima!",
      data_santri: body,
    });
  } catch (error) {
    return c.json({ error: "format json salah atau server error" }, 500);
  }
});

const port = 3445;

console.log(`Running at http://localhost:${port}`);

serve({ fetch: app.fetch, port });
