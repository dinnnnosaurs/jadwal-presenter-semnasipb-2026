# Kampus & Kos

Dashboard pribadi berbahasa Indonesia untuk mahasiswa yang tinggal di kos. Aplikasi statis tanpa dependensi atau layanan basis data eksternal.

## Fitur

- **Tugas & proyek:** papan Kanban dengan geser kartu, daftar, kalender, pencarian, filter, prioritas, penanggung jawab, dan subtugas.
- **Jadwal kuliah:** jadwal mingguan, waktu, ruang, dosen, serta peringatan ketika jadwal beririsan.
- **Catatan:** penyunting teks dan pratinjau judul, daftar, ceklis, serta teks tebal.
- **Uang saku:** pemasukan dan pengeluaran, kategori, filter bulan, anggaran bulanan, serta arus kas bersih.
- **Tagihan kos:** tagihan berulang, penyesuaian akhir bulan, status lunas per periode, dan pencatatan pembayaran ke pengeluaran.
- **Daftar belanja:** jumlah, estimasi total, serta ceklis barang yang sudah dibeli.
- **Timer fokus:** fokus 25 menit, jeda 5/15 menit, lanjut setelah muat ulang, serta riwayat sesi.

## Data pribadi

Data disimpan di `localStorage` browser dengan nama `kampus-kos:workspace:v1`. GitHub hanya menyajikan kode aplikasi. Data yang dimasukkan tidak diunggah ke repositori. Tidak ada akun, sinkronisasi antarperangkat, kolaborasi langsung, atau pemberitahuan latar belakang.

Gunakan **Pengaturan & cadangan → Ekspor data** secara berkala. Impor mengganti seluruh ruang kerja setelah konfirmasi dan mengunduh salinan data saat ini. Cadangan divalidasi sebelum perubahan dilakukan. Hapus contoh akan mempertahankan data yang sudah dibuat atau diubah sendiri.

Arus kas menghitung pemasukan dikurangi pengeluaran pada bulan terpilih, tanpa membawa saldo bulan sebelumnya. Pembayaran tagihan dicatat pada tanggal pembayaran sebenarnya, dengan periode tagihan tersimpan terpisah. Menghapus transaksi pembayaran membuka kembali status tagihan. Ceklis belanja tidak otomatis membuat pengeluaran.

## Menjalankan

Aktifkan GitHub Pages dari cabang `main` pada direktori akar. Buka jalur `/task-manager/`. Seluruh aset memakai alamat relatif, sehingga dapat dipindahkan ke repositori Pages tersendiri.

Untuk pengembangan lokal, sajikan direktori ini dengan server HTTP statis. Membuka langsung melalui `file://` tidak disarankan karena modul JavaScript dan kebijakan penyimpanan browser.

## Pemeriksaan

```sh
cd task-manager
npm test
node --check app.js
node --check model.js
```

Tidak ada tahap pemasangan dependensi atau kompilasi. Berkas aplikasi: `index.html`, `styles.css`, `app.js`, `model.js`, dan `icon.svg`.

## Pintasan

| Tombol | Fungsi |
| --- | --- |
| N | Buat tugas |
| / | Cari |
| Ctrl/⌘ K | Buka pencarian |
| Esc | Tutup dialog |

Antarmuka dapat digunakan melalui sentuhan atau papan ketik. Alternatif geser kartu tersedia pada pemilih status di detail tugas dan tampilan daftar. Tidak memakai gambar, fon, analitik, atau skrip dari layanan pihak ketiga.
