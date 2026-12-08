FRUVELLA - TAHAP 2 (PRE-ORDER TANPA DATABASE)

Cara menjalankan:
1. Ekstrak ZIP ini.
2. Buka folder hasil ekstrak.
3. Buka index.html menggunakan browser (Chrome/Edge).

Fitur Tahap 3:
- Katalog dan landing page Fruvella.
- Keranjang pemesanan dan form data pelanggan.
- Pilihan pickup atau delivery.
- Ringkasan pesanan dan penyimpanan draft lokal di browser.
- Tombol checkout yang membuka WhatsApp admin dengan rincian pesanan otomatis.
- Tombol WhatsApp mengambang untuk menghubungi admin.
- Harga seluruh produk ditetapkan Rp15.000.
- Periode PO ditetapkan 11–16 Desember 2026.
- Tombol tambah produk dan checkout otomatis aktif hanya selama periode PO (zona waktu Asia/Jakarta).
- Keranjang menghitung subtotal setiap produk dan total pesanan secara otomatis.

Konfigurasi WhatsApp admin:
- Nomor: +62 882-0035-98967
- Format tautan WhatsApp: 62882003598967
- Jika nomor admin berubah, perbarui konstanta ADMIN_WHATSAPP di js/script.js
  serta tautan wa.me pada tombol WhatsApp di index.html.

Catatan penting:
- Website ini tidak menggunakan database online atau backend.
- Draft pesanan disimpan di penyimpanan lokal browser pelanggan (jika tersedia).
- Pesanan baru terkirim setelah pelanggan menekan tombol kirim dan menyelesaikan pengiriman di WhatsApp.
- Biaya delivery (jika ada) belum termasuk total produk dan dikonfirmasi admin.
- Produk dan konten dikelola melalui file website.

Konfigurasi harga dan periode PO:
- Harga per produk: Rp15.000 (konstanta UNIT_PRICE di js/script.js).
- Periode: 11–16 Desember 2026 (PO_START dan PO_END di js/script.js).


PEMBARUAN: Tombol tambah produk dan checkout selalu aktif. Informasi PO 11-16 Desember 2026 tetap ditampilkan sebagai informasi jadwal, bukan pembatasan pemesanan.
