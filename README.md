# FLOWER SALMA – PASTEL BLUE EDITION

## Menjalankan di komputer
Pasang Node.js 20+, lalu di folder proyek:
    npm install
    npm run dev      (buka alamat yang muncul)
    npm run build    (hasil siap tayang di folder dist)

## Ubah harga & paket: src/products.js
`['1 bulan',43000]` = durasi dan harga (angka tanpa titik). Tambah paket dengan `p('Nama', [[...]])`.
Produk baru: salin satu blok, beri `id` unik. `needsEmail: true` mewajibkan email.
Jaga tanda koma, kurung, dan kutip.

## Ganti foto
- Profil: src/assets/profil.jpg
- QRIS: simpan sebagai src/assets/qris.png (atau .jpg)
- Produk: src/assets/products/ID.png, contoh netflix.png, canva.png, vidio.png.
ID sama dengan `id` di products.js. Huruf kecil, hanya satu file per nama.

## Nomor WhatsApp, status toko, jam, pembayaran, garansi: src/config.js
- whatsapp: '628xxxxxxxxxx'
- isOpen: true (buka) / false (tutup)
- payment.shopeepayNumber, payment.shopeepayName, warranty

## Deploy ke Netlify
Cara cepat: buka app.netlify.com/drop, unggah isi file netlify-drop.zip (ekstrak dulu).
Setelah mengedit file di src, cara ini perlu `npm run build` lagi.

Cara mudah diedit dari HP:
1. Buat repository di github.com, unggah seluruh isi folder proyek (folder src harus tetap utuh).
2. Di Netlify: Add new project > Import from Git > pilih repository > Deploy.
3. Setiap kali kamu mengedit file di GitHub dan Commit, Netlify memperbarui website otomatis.
