# Favorit Shopee — landing page

Landing page statis berbahasa Indonesia. HTML, CSS, dan aset lokal; tidak memerlukan instalasi dependensi atau build. Fitur dan panduan didasarkan pada deskripsi Chrome Web Store, diperiksa 27 Oktober 2026. Gambar dari listing Web Store merupakan ilustrasi dengan data contoh.

## Preview lokal

Jalankan `node preview.mjs` dari folder ini, lalu buka http://127.0.0.1:4173.

## SEO yang disiapkan

- Judul dan deskripsi untuk pencarian favorit/wishlist Shopee di PC dan laptop.
- HTML lengkap tanpa ketergantungan JavaScript untuk isi, link, dan FAQ.
- Satu H1, struktur heading, bahasa Indonesia, alt gambar, layout responsif.
- Canonical, Open Graph, SoftwareApplication dan FAQPage JSON-LD.
- robots.txt dan sitemap.xml.

Markup FAQ tidak menjamin rich result. SEO dan sitemap tidak menjamin indeks atau peringkat Google.

## Langkah setelah publikasi

1. Tambahkan URL situs publik sebagai properti URL-prefix di Google Search Console.
2. Verifikasi kepemilikan dengan metode yang tersedia. Jika memakai meta tag atau file HTML, tambahkan kode verifikasi yang benar ke halaman/files dan terbitkan ulang. Jangan memakai kode contoh.
3. Kirim `sitemap.xml`, lalu gunakan URL Inspection untuk meminta pengindeksan halaman utama.
4. Tambahkan tautan situs ini ke halaman ekstensi dan konten tutorial yang relevan.
5. Pantau kueri dan klik di Search Console. Belum ada analytics atau pelacak pengunjung yang dipasang.

## Alternatif hosting gratis: Cloudflare Pages

Isi folder `dist` dapat diunggah sebagai website statis melalui Direct Upload Cloudflare Pages. Paket gratis menyediakan subdomain pages.dev; domain sendiri opsional dan pembeliannya terpisah.

Saat pindah hosting, ganti origin di canonical, Open Graph, JSON-LD, robots.txt dan sitemap.xml dengan URL publik yang benar. Hindari mempertahankan dua versi aktif yang saling bersaing; pilih domain utama dan gunakan redirect/canonical yang sesuai.

Referensi: https://developers.cloudflare.com/pages/functions/pricing/ dan https://developers.cloudflare.com/pages/get-started/direct-upload/.
