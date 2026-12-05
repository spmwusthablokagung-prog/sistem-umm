# UMM - Aplikasi Titipan (PWA) + Google Spreadsheet
1. Buat Google Spreadsheet baru > Extensions > Apps Script. Tempel isi Code.gs, ganti TOKEN dengan kode rahasia panjang acak.
2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Salin URL /exec.
3. Unggah isi folder ini (index.html, manifest.json, sw.js, 2 ikon) ke hosting HTTPS gratis (Cloudflare Pages / Netlify / GitHub Pages).
4. Buka alamatnya di HP (Chrome) > menu > Install app / Tambahkan ke layar utama. Di iPhone: Safari > Bagikan > Add to Home Screen.
5. Buka config.js, isi url dan token (sama dengan TOKEN di Code.gs), simpan, lalu unggah bersama file lain. Aplikasi tersambung otomatis, tanpa isi di menu.
APK (opsional): masukkan alamat hosting ke pwabuilder.com > Android.
