<div align="center">
  <h1>🧑‍💻 Portofolio — Wahyu Pratama</h1>

  <p>
    <img src="https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" />
    <img src="https://img.shields.io/badge/Svelte_5-FF3E00?style=for-the-badge&logo=svelte&logoColor=white" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
    <img src="https://img.shields.io/badge/Bun-FBF0DF?style=for-the-badge&logo=bun&logoColor=black" />
    <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
    <img src="https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black" />
    <img src="https://img.shields.io/badge/Upstash_Redis-00E9A3?style=for-the-badge&logo=upstash&logoColor=black" />
    <img src="https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white" />
    <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  </p>

  <p>
    <strong>Website portofolio pribadi &amp; blog full-stack</strong><br />
    Menampilkan profil, pengalaman, project, sertifikat, tulisan, dan form kontak dalam satu tempat.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Status-Active-success?style=flat-square" />
  </p>
</div>

---

## 🌟 Overview

**Portofolio** adalah aplikasi web full-stack pribadi milik **Wahyu Pratama** yang dibangun dengan **SvelteKit 2 (Svelte 5 runes)**, **TypeScript**, dan **Tailwind CSS v4**. Konten dinamis (project, sertifikat, pengalaman) disimpan di **PostgreSQL** dan diakses melalui **Drizzle ORM**, sedangkan artikel blog ditulis sebagai file **Markdown** yang di-render di server dengan **Shiki** untuk syntax highlighting.

Selain sebagai etalase karya, aplikasi ini juga menjadi sarana belajar membangun produk end-to-end: mulai dari desain UI bergaya terminal, optimasi animasi, caching berlapis, keamanan form kontak, SEO, hingga CI/CD. Aplikasi memakai **Bun** sebagai package manager & runtime, **Upstash Redis** untuk rate limiting dan cache grafik kontribusi GitHub, serta **Resend** untuk mengirim email dari form kontak.

---

## ✨ Fitur Utama

- 🖥️ **UI bergaya terminal** — jendela terminal palsu, syntax highlight, animasi `reveal`/`fade` berbasis `IntersectionObserver`, dan dukungan penuh `prefers-reduced-motion`
- 🏠 **Halaman utama** — Hero dengan foto & tautan sosial, About (bio, fakta singkat, hobi, tech stack), daftar pengalaman dari database, teaser project unggulan & sertifikat unggulan, serta form kontak
- 👤 **About & pengalaman** — diambil dari database, menampilkan status `Active`/`Completed`, durasi otomatis dalam bulan/tahun, tipe pekerjaan, dan lokasi kerja
- 📂 **Halaman Project** — filter status (`all` / `ongoing` / `completed`), pagination 6 per halaman, kartu project dengan role, problem solved, tech stack berwarna, serta link GitHub/live yang disembunyikan jika visibility-nya `hidden`
- 🏆 **Halaman Sertifikat** — filter `all` / `winner`, pagination 9 per halaman, badge pemenang, dan tanggal yang mengikuti bahasa aktif
- 📝 **Blog berbasis Markdown** — frontmatter (`gray-matter`), draft hanya terlihat saat development, estimasi waktu baca, syntax highlighting **Shiki** (tema `github-dark`), dan pagination 9 per halaman
- 📬 **Form kontak aman** — validasi client + server dengan **Zod**, honeypot anti-bot, penolakan line break pada field satu baris (cegah email header injection), dan pengiriman email lewat **Resend**
- 🛡️ **Rate limiting** — 3 pesan per 10 menit per IP menggunakan **Upstash Ratelimit** (sliding window)
- 📊 **Grafik kontribusi GitHub** — heatmap kontribusi setahun terakhir dengan statistik streak, busiest day, dan animasi count-up; data di-cache berlapis (memori → Redis → API) dengan pola _stale-while-revalidate_
- 🌐 **Multi-bahasa** — state bahasa global (`id` / `en`) untuk elemen tertentu seperti feedback form kontak dan format tanggal sertifikat
- 🔍 **SEO lengkap** — title, description, canonical (tanpa query string), Open Graph, Twitter Card, artikel metadata, JSON-LD, `sitemap.xml`, dan `robots.txt`
- 🔐 **Security headers** — `X-Content-Type-Options`, `X-Frame-Options`, dan `Referrer-Policy` di setiap response
- ⚙️ **CI/CD & otomasi** — GitHub Actions untuk lint, type check, dan build; workflow keep-alive Supabase; Dependabot mingguan

---

## 🛠️ Tech Stack

| Kategori         | Teknologi                             |
| ---------------- | ------------------------------------- |
| Framework        | SvelteKit 2                           |
| UI               | Svelte 5 (runes, actions, transition) |
| Bahasa           | TypeScript                            |
| Styling          | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Runtime & PM     | Bun                                   |
| Database         | PostgreSQL                            |
| ORM & Migrasi    | Drizzle ORM + Drizzle Kit             |
| Cache / Rate Lim | Upstash Redis + `@upstash/ratelimit`  |
| Email            | Resend                                |
| Validasi         | Zod                                   |
| Blog & Highlight | `gray-matter`, `marked`, Shiki        |
| Build Tool       | Vite 8                                |
| Database Lokal   | Docker Compose (PostgreSQL)           |
| CI/CD & Otomasi  | GitHub Actions, Dependabot            |
| Deployment       | `@sveltejs/adapter-auto`              |

---

## 📋 Daftar Isi

1. [Environment Configuration](#️-environment-configuration)
2. [Cara Menjalankan Aplikasi](#-cara-menjalankan-aplikasi)
3. [Project Structure](#-project-structure)
4. [Routes & API](#-routes--api)
5. [Database](#️-database)
6. [Kualitas Kode](#-kualitas-kode)
7. [CI/CD & Otomasi](#-cicd--otomasi)
8. [Troubleshooting](#️-troubleshooting)

---

## ⚙️ Environment Configuration

Copy `.env.example` menjadi `.env`, lalu isi value yang dibutuhkan:

```bash
cp .env.example .env
```

| Variabel                     | Wajib                  | Deskripsi                                                                                                                                                            |
| ---------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`               | Ya (saat boot)         | Connection string PostgreSQL. Lokal: `postgres://root:mysecretpassword@localhost:5432/local`. Production: gunakan Supabase transaction pooler (port `6543`).         |
| `RESEND_API_KEY`             | Ya (untuk form kontak) | API key dari dashboard Resend.                                                                                                                                       |
| `CONTACT_FROM_EMAIL`         | Opsional               | Alamat pengirim yang domainnya sudah terverifikasi di Resend. Fallback: `Portfolio Contact <onboarding@resend.dev>`.                                                 |
| `CONTACT_TO_EMAIL`           | Ya (untuk form kontak) | Inbox yang menerima pesan dari form kontak.                                                                                                                          |
| `UPSTASH_REDIS_REST_URL`     | Ya di production       | URL REST Upstash Redis. Dipakai untuk rate limit kontak dan cache grafik GitHub.                                                                                     |
| `UPSTASH_REDIS_REST_TOKEN`   | Ya di production       | Token REST Upstash Redis.                                                                                                                                            |
| `PUBLIC_SITE_URL`            | Opsional               | URL publik situs tanpa trailing slash (mis. `https://xxxx.vercel.app`). Fallback: `http://localhost:5173`. Dipakai untuk canonical, Open Graph, sitemap, dan robots. |
| `SUPABASE_URL`               | Hanya workflow         | Base URL project Supabase (tanpa `/rest/v1`). Dipakai workflow `keep-alive.yml`; belum direferensikan oleh kode aplikasi.                                            |
| `SUPABASE_ANON_KEY`          | Hanya workflow         | Anon key Supabase untuk workflow keep-alive. Jangan pernah memakai `service_role` key.                                                                               |
| `PORT` / hostname DB & Redis | Opsional               | `compose.yaml` mengekspos PostgreSQL di `5432` dengan user `root`, password `mysecretpassword`, dan database `local`.                                                |

> ⚠️ **Catatan perilaku environment:**
>
> - `DATABASE_URL` dicek saat modul database di-import — aplikasi akan gagal boot jika kosong.
> - Di **production**, jika `UPSTASH_REDIS_REST_URL`/`TOKEN` kosong, endpoint kontak akan error (rate limiter wajib ada). Di **development**, rate limit dilewati. Jika Upstash sedang gagal, request tetap diizinkan agar pengunjung tidak terblokir.
> - Untuk grafik GitHub, jika env Upstash kosong aplikasi tetap berjalan (cache memori saja, lalu fallback ke API publik).
> - `RESEND_API_KEY` dan `CONTACT_TO_EMAIL` dicek saat form kontak dikirim; jika kosong API mengembalikan `502 send_failed`.

---

## 🚀 Cara Menjalankan Aplikasi

### Prasyarat

- [Bun](https://bun.sh/) terinstall
- PostgreSQL — bisa memakai Docker Compose yang sudah disediakan, atau instance PostgreSQL lokal

### Langkah Development

```bash
git clone https://github.com/WahyuPratama222/portofolio.git
cd portofolio
cp .env.example .env   # isi minimal DATABASE_URL
bun install
```

**1. Jalankan PostgreSQL lokal**

Dengan Docker Compose (port `5432`):

```bash
docker compose up -d
# atau: bun run db:start   (menjalankan di foreground)
```

Pastikan `DATABASE_URL` di `.env` sesuai dengan kredensial di `compose.yaml`:

```env
DATABASE_URL=postgres://root:mysecretpassword@localhost:5432/local
```

**2. Siapkan skema database**

Pilih salah satu:

```bash
bun run db:push       # push langsung skema dari schema.ts (cocok untuk development)
# atau
bun run db:migrate    # jalankan migrasi SQL di folder drizzle/
```

**3. Isi data awal (seed)**

Seed dijalankan langsung dengan Bun, **berurutan** karena project dan sertifikat merujuk tag berdasarkan nama:

```bash
bun src/lib/server/db/seed-tags.ts
bun src/lib/server/db/seed-projects.ts
bun src/lib/server/db/seed-certificates.ts
bun src/lib/server/db/seed-experiences.ts
```

> Seed project & sertifikat menghapus data lamanya lalu insert ulang. Seed tag memakai upsert sehingga aman dijalankan berulang.

**4. Jalankan development server**

```bash
bun run dev
# atau buka otomatis di browser:
bun run dev -- --open
```

Aplikasi berjalan di `http://localhost:5173`.

### Build Production

```bash
bun run build
bun run preview
```

Proyek memakai `@sveltejs/adapter-auto`, sehingga deploy mengikuti platform yang terdeteksi (misalnya Vercel). Untuk production, siapkan environment variable di platform hosting — terutama `DATABASE_URL`, `PUBLIC_SITE_URL`, kredensial Resend, dan Upstash.

### Perintah Database Lainnya

| Perintah              | Kegunaan                                             |
| --------------------- | ---------------------------------------------------- |
| `bun run db:start`    | Menjalankan PostgreSQL via `docker compose up`       |
| `bun run db:push`     | Push skema langsung ke database (`drizzle-kit push`) |
| `bun run db:generate` | Generate file migrasi dari perubahan skema           |
| `bun run db:migrate`  | Menerapkan migrasi (`drizzle-kit migrate`)           |
| `bun run db:studio`   | Membuka Drizzle Studio                               |

---

## 📁 Project Structure

```
portofolio/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                  # Lint, type check, build (push main & PR)
│   │   └── keep-alive.yml          # Ping Supabase tiap 3 hari
│   └── dependabot.yml              # Update mingguan Bun & GitHub Actions
├── drizzle/                        # File migrasi SQL + snapshot metadata
├── src/
│   ├── app.css                     # Tema Tailwind, animasi, tipografi artikel
│   ├── app.html
│   ├── app.d.ts
│   ├── hooks.server.ts             # Security headers di setiap response
│   ├── content/
│   │   └── blog/                   # Artikel Markdown (*.md)
│   ├── lib/
│   │   ├── actions/
│   │   │   ├── fade.ts             # Aksi fade-in saat masuk viewport
│   │   │   └── reveal.ts           # Aksi reveal + delay
│   │   ├── components/             # Navbar, Hero, About, Contact, Card, Seo, dll.
│   │   ├── data/
│   │   │   └── socials.ts          # Data sosial + EMAIL + GITHUB_USERNAME
│   │   ├── server/
│   │   │   ├── db/
│   │   │   │   ├── index.ts        # Koneksi Drizzle + postgres.js
│   │   │   │   ├── schema.ts       # Definisi tabel, enum, relasi
│   │   │   │   ├── seed-db.ts      # Koneksi khusus seed
│   │   │   │   ├── seed-tags.ts
│   │   │   │   ├── seed-projects.ts
│   │   │   │   ├── seed-certificates.ts
│   │   │   │   └── seed-experiences.ts
│   │   │   ├── queries/
│   │   │   │   ├── projects.ts     # Query project + sanitasi link hidden
│   │   │   │   ├── certificates.ts # Query sertifikat + highlight
│   │   │   │   ├── experiences.ts  # Query pengalaman
│   │   │   │   └── github.ts       # Cache berlapis grafik kontribusi GitHub
│   │   │   ├── blog.ts             # Load markdown, render + Shiki
│   │   │   ├── contact-schema.ts   # Validasi Zod form kontak
│   │   │   ├── email.ts            # Template & pengiriman email Resend
│   │   │   └── rate-limit.ts       # Upstash Ratelimit (3 pesan / 10 menit)
│   │   ├── stores/
│   │   │   └── lang.svelte.ts      # State bahasa global (id/en)
│   │   ├── utils/
│   │   │   └── scroll.ts           # Smooth scroll ke section
│   │   └── config.ts               # SITE_URL, nama situs, SEO default
│   └── routes/
│       ├── +layout.svelte          # Navbar, progress bar navigasi, Footer
│       ├── +page.svelte            # Home
│       ├── +page.server.ts
│       ├── +error.svelte           # Halaman error bergaya terminal
│       ├── project/
│       │   ├── +layout.server.ts   # Streaming grafik GitHub
│       │   ├── +page.server.ts     # Filter status + pagination
│       │   └── +page.svelte
│       ├── certificate/
│       │   ├── +page.server.ts     # Filter winner + pagination
│       │   └── +page.svelte
│       ├── blog/
│       │   ├── +page.server.ts
│       │   ├── +page.svelte
│       │   └── [slug]/
│       │       ├── +page.server.ts
│       │       └── +page.svelte
│       ├── api/contact/+server.ts  # Endpoint POST form kontak
│       ├── sitemap.xml/+server.ts
│       └── robots.txt/+server.ts
├── static/                         # cv.pdf, profile.webp, og.png, favicon, ikon SVG
├── compose.yaml                    # PostgreSQL lokal
├── drizzle.config.ts
├── vite.config.ts                  # Konfigurasi SvelteKit + Tailwind
└── .env.example
```

---

## 🔌 Routes & API

### Halaman

| Route          | Query String                        | Keterangan                                               |
| -------------- | ----------------------------------- | -------------------------------------------------------- |
| `/`            | –                                   | Home: Hero, About, teaser project & sertifikat, Contact  |
| `/project`     | `?status=ongoing\|completed&page=N` | Semua project, pagination 6/halaman                      |
| `/certificate` | `?filter=winner&page=N`             | Semua sertifikat, pagination 9/halaman                   |
| `/blog`        | `?page=N`                           | Daftar artikel, pagination 9/halaman                     |
| `/blog/[slug]` | –                                   | Detail artikel; `404` jika slug tidak ditemukan          |
| Halaman error  | –                                   | `+error.svelte` bergaya terminal (404 atau error server) |

### Endpoint Server

| Method | Endpoint       | Keterangan                                                         |
| ------ | -------------- | ------------------------------------------------------------------ |
| POST   | `/api/contact` | Kirim pesan dari form kontak (rate limited, honeypot, Zod, Resend) |
| GET    | `/sitemap.xml` | Sitemap dinamis (halaman statis + semua artikel blog)              |
| GET    | `/robots.txt`  | Allow semua crawler + menunjuk ke sitemap                          |

### `POST /api/contact`

Request body (JSON):

```json
{
	"name": "Nama Pengirim",
	"email": "pengirim@email.com",
	"subject": "Subjek pesan",
	"message": "Isi pesan minimal 10 karakter.",
	"website": ""
}
```

`website` adalah field **honeypot** — pengunjung asli tidak pernah mengisinya. Jika terisi, server membalas `{ "ok": true }` tanpa mengirim email.

Response:

| Status | Body                                                             | Kondisi                               |
| ------ | ---------------------------------------------------------------- | ------------------------------------- |
| `200`  | `{ "ok": true }`                                                 | Email terkirim (atau honeypot terisi) |
| `400`  | `{ "ok": false, "code": "bad_request" }`                         | Body bukan JSON / bukan objek         |
| `400`  | `{ "ok": false, "code": "validation" }`                          | Gagal validasi Zod                    |
| `429`  | `{ "ok": false, "code": "rate_limited", "retryAfter": <detik> }` | Melebihi 3 pesan / 10 menit per IP    |
| `502`  | `{ "ok": false, "code": "send_failed" }`                         | Resend gagal mengirim email           |

Aturan validasi (`contact-schema.ts`): `name` 2–100, `email` valid maks 254, `subject` 3–150, `message` 10–5000; field satu baris (`name`, `subject`) menolak karakter baris baru.

---

## 🗄️ Database

Skema didefinisikan di `src/lib/server/db/schema.ts` dan dimigrasikan dengan Drizzle Kit.

| Tabel              | Kolom utama                                                                                                                                                                     | Keterangan                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `tags`             | `id`, `name` (unik), `color`, `created_at`                                                                                                                                      | Tag berwarna untuk project & sertifikat                                 |
| `projects`         | `id`, `name`, `description`, `problem_solved`, `status`, `role[]`, `preview_image`, `github_url`, `web_url`, `github_visibility`, `web_visibility`, `is_featured`, `sort_order` | Project unggulan tampil di Home; link `hidden` tidak dikirim ke browser |
| `project_tags`     | `project_id`, `tag_id` (PK gabungan, cascade delete)                                                                                                                            | Relasi many-to-many project ↔ tag                                       |
| `certificates`     | `id`, `name`, `description`, `date`, `preview_image`, `is_winner`                                                                                                               | Sertifikat/kursus & pencapaian lomba                                    |
| `certificate_tags` | `certificate_id`, `tag_id` (PK gabungan, cascade delete)                                                                                                                        | Relasi many-to-many sertifikat ↔ tag                                    |
| `experiences`      | `id`, `org_name`, `role`, `type`, `start_date`, `end_date`, `points[]`, `location_type`, `logo_url`                                                                             | `end_date` null = masih aktif                                           |

Enum PostgreSQL:

- `status`: `ongoing` | `completed`
- `visibility`: `public` | `hidden`
- `location_type`: `remote` | `onsite` | `hybrid`
- `experience_type`: `work` | `freelance` | `organization`

Catatan koneksi: `src/lib/server/db/index.ts` memakai `postgres(env.DATABASE_URL, { prepare: false })` karena Supabase transaction pooler (port `6543`) tidak mendukung prepared statements.

### Blog

Artikel blog bukan dari database, melainkan file Markdown di `src/content/blog/*.md` yang di-bundle saat build lewat `import.meta.glob`. Frontmatter yang didukung:

```yaml
---
title: Judul Artikel
description: Ringkasan singkat
date: 2026-01-15
updated: 2026-02-01 # opsional
tags: [backend, database]
cover: /blog/cover.webp # opsional, file di static/blog/
draft: false # draft tersembunyi di production
---
```

Bahasa yang didukung syntax highlighting Shiki: `ts`, `js`, `json`, `bash`, `sql`, `svelte`, `html`, `css`, `yaml`, `dockerfile` (kode dengan bahasa lain tetap ditampilkan sebagai blok polos).

> 📝 Folder `src/content/blog/` saat ini masih kosong — halaman `/blog` akan menampilkan pesan kosong sampai artikel pertama ditambahkan.

---

## ✅ Kualitas Kode

Repo ini belum memiliki unit test, tetapi memiliki pemeriksaan otomatis:

```bash
bun run lint    # Prettier check + ESLint
bun run format  # Format ulang dengan Prettier
bun run check   # SvelteKit sync + svelte-check (termasuk drizzle.config.ts)
```

CI juga menjalankan `bun run build` untuk memastikan build production berhasil.

---

## ⚡ CI/CD & Otomasi

### `ci.yml` — Check and Build

Dipicu saat push ke branch `main` dan setiap pull request. Langkahnya:

1. Install dependencies dengan `bun install --frozen-lockfile`
2. `bun run lint` — Prettier check + ESLint
3. `bun run check` — `svelte-check` dengan TypeScript
4. `bun run build`

Job memakai dummy environment variables agar type check dan build tidak gagal karena env kosong.

### `keep-alive.yml` — Supabase Keep Alive

Berjalan terjadwal setiap 3 hari (`0 0 */3 * *`) dan bisa dipicu manual. Melakukan request `GET` ke endpoint REST Supabase (`/rest/v1/tags?select=id&limit=1`) memakai secrets `SUPABASE_URL` dan `SUPABASE_ANON_KEY` — tujuannya mencegah project Supabase free-tier di-pause karena tidak aktif.

### Dependabot

Mengecek update mingguan untuk dependency Bun (minor & patch digabung dalam satu PR) dan GitHub Actions.

---

## 🛠️ Troubleshooting

### Problem: `Error: DATABASE_URL is not set`

**Penyebab:** `DATABASE_URL` belum ada di `.env` atau environment hosting.

**Solusi:** isi `DATABASE_URL` sesuai database yang dipakai. Untuk lokal dengan `compose.yaml`:

```env
DATABASE_URL=postgres://root:mysecretpassword@localhost:5432/local
```

### Problem: `/api/contact` mengembalikan `502 send_failed`

**Penyebab:** `RESEND_API_KEY` atau `CONTACT_TO_EMAIL` belum diset, `CONTACT_FROM_EMAIL` belum terverifikasi di Resend, atau layanan Resend sedang gagal. Cek log server (`Failed to send contact email:`).

**Solusi:** lengkapi env Resend di `.env`/hosting. Untuk pengiriman lokal, alamat `onboarding@resend.dev` hanya bisa mengirim ke email pemilik akun Resend.

### Problem: Request kontak error di production karena Upstash

**Penyebab:** Di production, `checkRateLimit()` melempar error jika `UPSTASH_REDIS_REST_URL` dan `UPSTASH_REDIS_REST_TOKEN` tidak ada.

**Solusi:** set kedua variabel tersebut. Di development keduanya opsional — rate limit otomatis dilewati.

### Problem: Grafik kontribusi GitHub tidak muncul

**Penyebab:** API publik `github-contributions-api.jogruber.de` gagal/timeout dan tidak ada cache (memori/Redis) yang bisa dipakai. Query di-stream dari layout, jadi kegagalan hanya membuat komponen tidak dirender.

**Solusi:** pastikan server punya akses internet keluar, atau set Upstash Redis agar cache lebih tahan lama. Jika data lama masih ada di cache, grafik tetap ditampilkan.

### Problem: Halaman `/blog` kosong

**Penyebab:** belum ada file `.md` di `src/content/blog/`, atau artikel ditandai `draft: true` saat build production.

**Solusi:** tambahkan artikel `.md` dengan frontmatter yang benar, lalu restart dev server / rebuild.

### Problem: `port is already allocated` saat `docker compose up`

**Penyebab:** PostgreSQL lain sudah memakai port `5432` di host.

**Solusi:** matikan container/instance yang bentrok, atau ubah mapping port di `compose.yaml` (mis. `5433:5432`) dan sesuaikan `DATABASE_URL`.

### Problem: Error koneksi ke Supabase pooler

**Penyebab:** koneksi memakai port langsung (`5432`) atau prepared statements tidak didukung.

**Solusi:** arahkan `DATABASE_URL` ke Supabase transaction pooler (port `6543`). Kode sudah memakai `prepare: false` sehingga cocok dengan pooler.

### Problem: `bun run db:push` / migrasi gagal karena env belum terbaca

**Penyebab:** `drizzle.config.ts` membaca `process.env.DATABASE_URL`.

**Solusi:** pastikan `.env` berada di root project dan perintah dijalankan lewat Bun (Bun otomatis memuat `.env`), atau export `DATABASE_URL` di shell.

---

<div align="center">
  <sub>Dibuat dan dikembangkan oleh <strong>Wahyu Pratama</strong></sub>

<br /><br />

<a href="https://github.com/WahyuPratama222"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" /></a>
<a href="https://www.linkedin.com/in/wahyu-pratama-ptm"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="https://mail.google.com/mail/?view=cm&fs=1&to=wahyupratama110107@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" /></a>

</div>
