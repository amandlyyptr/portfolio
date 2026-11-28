# Portfolio — Amanda Aulia Putri

Website portfolio statis (HTML, CSS, JavaScript) — tanpa build step.

## Deploy ke Vercel

**Cara 1 — lewat GitHub (disarankan)**
1. Buat repository baru di GitHub, upload semua file di folder ini.
2. Buka https://vercel.com/new, pilih repository tersebut.
3. Framework Preset: **Other**. Build Command & Output Directory dikosongkan. Klik **Deploy**.

**Cara 2 — Vercel CLI**
```bash
npm i -g vercel
cd portfolio
vercel --prod
```

## Edit konten
Semua data project, skill, dan sertifikat ada di bagian atas `script.js`.
Teks lain (tentang, pengalaman, riset, HKI) ada di `index.html`.

## Gambar & dokumen
- Foto profil: `img/foto.jpg`
- Sampul project (opsional): `img/projects/01.jpg` ... `10.jpg` (urut sesuai daftar project). Kalau tidak ada, dipakai ilustrasi bawaan.
- PDF HKI: `docs/sertifikat-hki-coogil.pdf` dan `docs/surat-ciptaan-aqua-pond-iot.pdf`
- Link GitHub per project: tambahkan field `g: "https://github.com/amandlyyptr/nama-repo"` pada project di `script.js`.

## Foto tengah (bagian sebelum Projects)
- Satu foto tanpa bingkai: `img/foto-2.png` (disarankan PNG transparan, potret setengah badan, rasio 4:5, mis. 1000x1300 px).
- Kalau tidak ada, dipakai `img/foto-2.jpg`, lalu `img/foto.jpg`.

## Bahasa
- Tampilan awal: Inggris. Tombol EN | ID di navbar mengganti ke Indonesia.
- Teks ada di objek `T` (bagian atas `script.js`). Data project/skill/sertifikat juga ada di sana dalam dua bahasa.

## Kontak
- Instagram, email, LinkedIn, GitHub ada di bagian `#contact` di `index.html`.
