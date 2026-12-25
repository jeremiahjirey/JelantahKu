# JelantahKu — Landing Page

Landing page publik JelantahKu: layanan pengepul minyak jelantah dari rumah
tangga dan UMKM di Semarang. Penyetor mendaftar/jadwalkan jemput lewat form
atau WhatsApp, minyak ditimbang, lalu mendapat poin yang bisa ditukar.

Sumber kebenaran visual dan konten ada di [`DESIGN.MD`](DESIGN.MD). Token
warna, font (Plus Jakarta Sans), dan radius 12px diselaraskan dengan mockup
mobile dan dashboard admin JelantahKu.

## Menjalankan

Butuh Node.js dan npm.

```bash
npm ci
npm run dev
```

Buka <http://localhost:3000>.

Pemeriksaan sebelum commit:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start   # menjalankan hasil build
```

## Struktur

```text
src/
  app/
    layout.tsx        # font Plus Jakarta Sans, metadata SEO, JSON-LD
    page.tsx          # susunan section halaman
    globals.css       # token desain + kelas komponen (tombol, kartu, form)
    api/daftar/       # endpoint form pendaftaran
  components/
    Navbar.tsx        # navigasi sticky + tombol WhatsApp melayang
    Hero.tsx          # pembuka + pratinjau produk (nilai placeholder)
    CaraKerja.tsx     # 4 langkah setoran
    Poin.tsx          # skema poin & saldo
    UntukUMKM.tsx     # section gelap untuk warung/UMKM
    Panduan.tsx       # minyak yang diterima/tidak + cara menyimpan
    Tentang.tsx       # cerita dan misi
    Daftar.tsx        # section #daftar: form + kartu WhatsApp
    FormDaftar.tsx    # form pendaftaran (validasi + honeypot)
    Faq.tsx           # section #faq, akordeon
    Footer.tsx        # footer Deep Green
  config/
    site.ts           # konfigurasi yang bisa diubah tanpa menyentuh komponen
public/
  logo.png            # logo resmi (vertikal, Sunflower)
```

Form pendaftaran mengirim ke `POST /api/daftar`, yang meneruskan data ke
Google Apps Script/Google Sheets lewat variabel lingkungan
`GOOGLE_SCRIPT_URL`. Atur variabel itu di lingkungan deploy; jangan commit
nilainya ke repo.

## Wajib diisi sebelum rilis

Nilai bertanda `[ISI]` belum dikonfirmasi tim. Jangan rilis publik sebelum
semuanya diganti nilai resmi — terutama di `src/config/site.ts`:

- `url` — domain resmi.
- `whatsappNumber` — nomor WhatsApp resmi (format `62812...`, tanpa `+`).
- `instagramUrl` dan `email` resmi.
- `pointsRate` — tarif poin per liter (sekarang `null`, UI menampilkan
  "segera diumumkan").
- `minimumLiters` — minimal setoran.
- `pointsRedemption` — poin bisa ditukar dengan apa.
- `impactLiters` — angka liter terkumpul nyata, atau tetap `null`.
- `appLinks` — link Google Play/App Store bila aplikasi sudah rilis.

TODO lain:

- `public/og-image.png` (1200×630, latar Deep Green, logo Sunflower) belum
  ada, padahal dirujuk `siteConfig.ogImage` untuk Open Graph/Twitter card.
- Varian logo horizontal/ikon untuk navbar belum ada; navbar sementara
  memakai teks wordmark saja (lihat TODO di `src/components/Navbar.tsx`).
- Foto tim asli untuk section Tentang (lihat TODO di
  `src/components/Tentang.tsx`).
- Halaman Kebijakan Privasi resmi untuk tautan di footer dan jawaban FAQ.
- Jawaban FAQ bertanda `[ISI]` di `src/components/Faq.tsx`.
