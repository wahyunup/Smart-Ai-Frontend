# SmartAI

SmartAI adalah aplikasi web untuk membantu tim perusahaan mencari informasi dari dokumen internal lewat chatbot AI. Alih-alih membuka banyak file satu per satu, pengguna bisa bertanya dengan bahasa sehari-hari dan mendapatkan jawaban berdasarkan basis pengetahuan perusahaan.

## Kenalan dengan SmartAI

Bayangkan tim baru butuh mencari prosedur, kebijakan, atau informasi operasional. Biasanya mereka harus tahu dokumen mana yang perlu dibuka dan membaca isinya sendiri. SmartAI dirancang untuk membuat proses itu lebih praktis: perusahaan mengelola dokumen sebagai sumber pengetahuan, lalu karyawan bisa mencari jawabannya melalui chat.

Di dalam aplikasi, pengguna dapat:

- Bertanya kepada AI dan melanjutkan percakapan.
- Melihat riwayat percakapan.
- Mengakses topik pertanyaan cepat sesuai peran.
- Menggunakan fitur sesuai akses akun perusahaan.

Admin perusahaan mendapat area untuk mengelola dokumen dan staf, melihat dashboard serta log chat, mengatur profil perusahaan, dan mengelola langganan. Superadmin mendapat area terpisah untuk mengelola perusahaan dan admin, melihat transaksi serta audit log, dan mengatur aplikasi.

Alur produk yang dituju: dokumen perusahaan diunggah, isinya diproses menjadi basis pengetahuan, lalu AI menggunakannya sebagai konteks untuk menjawab pertanyaan. Kualitas jawaban dan pemrosesan dokumen bergantung pada layanan backend yang terhubung.

## Tech stack

| Teknologi | Peran |
| --- | --- |
| React 19 | Membangun antarmuka berbasis komponen |
| TypeScript | Menjaga tipe data dan membantu menemukan kesalahan saat development |
| Vite | Menjalankan development server dan membuat production build |
| Tailwind CSS 4 | Styling antarmuka |
| Material UI dan MUI X Charts | Komponen UI dan visualisasi grafik dashboard |
| React Router | Navigasi halaman dan routing berdasarkan area aplikasi |
| Axios | Komunikasi dengan REST API backend |
| Zustand | State bersama untuk beberapa kebutuhan aplikasi |
| React Markdown dan remark-gfm | Menampilkan jawaban atau konten Markdown |
| AOS dan Lucide React | Animasi elemen dan ikon antarmuka |

Dependency pendukung lainnya mencakup `uuid`, `SweetAlert2`, `jsPDF`, dan `html2canvas-pro`.

## Arsitektur folder

Frontend ini menggunakan **feature-based architecture**: kode utama dikelompokkan berdasarkan domain/fitur, bukan hanya berdasarkan jenis file. Komponen yang dipakai lintas fitur ditempatkan di `shared`.

```text
src/
├── features/
│   ├── aiChat/       # Chat AI, percakapan, FAQ, hooks, service, dan konfigurasi
│   ├── auth/         # Login, registrasi, verifikasi, dan reset password
│   ├── dashboard/    # Dashboard dan pengelolaan untuk admin/superadmin
│   └── home/         # Landing page dan pengenalan produk
├── shared/
│   ├── components/   # Komponen umum, UI, tabel, chart, sidebar, dan modal
│   ├── config/       # Konfigurasi navigasi
│   ├── hooks/        # Hooks lintas fitur
│   ├── layouts/      # Layout autentikasi dan layout aplikasi
│   ├── lib/          # Integrasi library, termasuk konfigurasi Axios
│   ├── routes/       # Definisi route aplikasi
│   ├── store/        # State bersama dengan Zustand
│   ├── types/        # Tipe TypeScript bersama
│   └── utils/        # Helper dan fungsi utilitas
├── assets/           # Aset visual dan ikon
├── App.tsx           # Root aplikasi yang merender route
├── App.css
├── index.css
└── main.tsx          # Entry point React
```

Di dalam feature, pola yang umum dipakai adalah memisahkan `pages`, `components`, `hooks`, dan `services` sesuai kebutuhan fitur. Jadi, alur sebuah fitur lebih mudah ditelusuri, sementara elemen yang dipakai bersama tidak perlu diduplikasi.

## Menjalankan di lokal

### Prasyarat

- Node.js 20.19+ atau 22.12+
- npm
- Backend SmartAI yang dapat diakses dari lingkungan development

### Instalasi

Buat file `.env` dari contoh yang tersedia:

```bash
copy .env.example .env
```

Isi URL backend di `.env`:

```env
VITE_LOCALHOST=http://localhost:PORT
VITE_API_BASE_URL=http://localhost:PORT
```

`VITE_LOCALHOST` dipakai sebagai base URL Axios, sedangkan `VITE_API_BASE_URL` dipakai oleh koneksi chat streaming. Sesuaikan keduanya dengan alamat backend yang digunakan. Jangan masukkan secret atau kredensial privat ke variable frontend `VITE_*`, karena nilainya dapat ikut terekspos ke browser.

Jalankan development server:

```bash
npm run dev
```

Perintah lain yang tersedia:

```bash
npm run build    # Type-check dan production build
npm run lint     # Pemeriksaan ESLint
npm run preview  # Menjalankan preview hasil build
```

## Catatan integrasi

Repository ini berisi **frontend**. Autentikasi, penyimpanan dan pemrosesan dokumen, pembuatan jawaban AI, serta data dashboard memerlukan backend/API yang sesuai. Frontend berkomunikasi dengan API tersebut melalui konfigurasi URL di `.env`.
