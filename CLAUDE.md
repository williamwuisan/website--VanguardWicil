# WicilTCG — Panduan Project

Situs referensi deck & kartu Cardfight!! Vanguard pribadi milik Wicil. Statis (HTML/CSS/JS polos, tanpa framework/build step), di-deploy ke GitHub Pages, preview lokal lewat `.claude/launch.json` config `"vanguard-site"` (port 8791).

**Bahasa: selalu balas ke user dalam Bahasa Indonesia**, kecuali diminta lain.

## Struktur

- `index.html` — semua "view" (home, decks, detail, search, glossary, game, og-story, compare) dalam satu file, di-toggle lewat `showView()`.
- `js/decks-data.js` — satu array besar `DECKS`, tiap elemen satu deck (lihat format di bawah).
- `js/script.js` — semua logic: render deck list/detail, hero carousel, tema background per-deck (`buildXxxFx()`), dst.
- `css/style.css` — semua style, termasuk tiap tema deck (`.xxx-bg`, keyframes, dll).
- `assets/` — gambar hero carousel (`hero-*.webp/jpg`), background tema deck (`*-bg.jpg`, dll), dan `assets/cards/` untuk scan tiap kartu.

## Cara nambah deck baru

Ini kerjaan yang paling sering diminta. Urutannya:

1. **Kumpulkan materi.** User biasanya kasih path folder di `E:\CLAUDE AI\MATERIALS\VANGUARD\<NAMA_DECK>` berisi scan `.webp` tiap kartu (nama file = card number, misal `V-BT09-002EN-VR.webp`).
2. **Baca tiap kartu satu-satu** (Read tool langsung ke file gambar) — catat nama, grade, efek lengkap. Kalau ada kartu yang scan-nya berbahasa Jepang (biasanya set yang belum rilis EN), cari terjemahan resmi via WebSearch/WebFetch (cek `en.cf-vanguard.com`, `cardfight.fandom.com`, TCGplayer listing, atau X/Twitter resmi `@cfvanguard_en`). Kalau memang belum ada rilis EN sama sekali, terjemahkan sendiri dari teks Jepang dan **tandai jelas** di awal `effect` sebagai belum resmi (lihat contoh kartu "Fairfield" di deck Harri Standard).
3. **Susun urutan sesuai instruksi user** — biasanya: grade besar→kecil, dipecah ke beberapa section (`"Ride Line"`, `"Main Deck"`, `"Stride"`), dengan aturan khusus kartu tertentu taruh di posisi tertentu (awal/akhir). Selalu tanya balik kalau instruksinya ambigu, tapi kalau pola sama persis dengan deck sebelumnya, ikuti pola itu.
4. **Copy gambar kartu ke `assets/cards/`** — **WAJIB cek collision dulu**: setelah copy, jalankan `git status --short assets/cards/` dan cari baris `M` (artinya nimpa file lama milik deck lain). Kalau ada, `git checkout -- <file>` untuk balikin punya deck lama, lalu copy ulang punya deck baru dengan nama file beda (kasih suffix set code, misal `-bt09`, `-ss10`). File yang muncul sebagai untracked baru (`??`) atau sudah ada tapi identik (no diff) itu aman — kadang dua deck karakter yang sama (misal Harri Premium & Harri Standard) memang pakai scan generic yang sama persis.
5. **Tulis entry deck baru** di akhir array `DECKS` dalam `js/decks-data.js`. Format tiap kartu:
   ```js
   {
     name: "...",
     nameJp: "...",       // opsional, isi kalau EN belum resmi rilis
     image: "assets/cards/....webp",
     grade: "G3",          // atau "G (Stride/G unit)", "G (Guardian)", "Crest"
     section: "Main Deck", // atau "Ride Line", "Stride"
     effect: "[AUTO](VC): ...\n[CONT]: ..."
   }
   ```
   Grade untuk kartu G-unit stride: `"G (Stride/G unit)"`. G-Guardian: `"G (Guardian)"`. Kartu Crest (bukan bagian dari 50 kartu): `"Crest"`, section tetap `"Stride"`, taruh paling akhir.
6. **Validasi syntax**: `node --check js/decks-data.js`.
7. **Background/tema deck**: kalau user minta "samakan dengan deck X yang sudah ada", cukup tambah entry deck baru ini ke `THEMED_DECKS` dan `DECK_ACCENTS` di `js/script.js` menunjuk ke tema yang sama (reuse `buildXxxFx()` yang sudah ada, jangan bikin ulang). Kalau user minta tema baru dari nol, generate background lewat Freepik/Magnific (`images_generate` lalu `images_upscale` preset `subtle`/`vivid` sesuai kebutuhan) berdasarkan lore asli clan/karakternya, lalu bikin `buildXxxFx()` baru + CSS-nya mengikuti pola tema yang sudah ada (background image + 2-4 lapis efek partikel/animasi ringan yang relevan temanya).
8. **Verifikasi di browser**: buka `http://localhost:8791`, panggil `showDeckDetail('id-deck-baru')`, cek `read_console_messages` (harus kosong), screenshot untuk cek background/tab Main Deck-Ride Line-Stride, dan jalankan query cepat lewat `javascript_exec` untuk cross-check jumlah kartu & urutan grade sesuai permintaan (lihat pola verifikasi di riwayat percakapan sebelumnya).
9. **Commit & push** dengan pesan yang jelas (deck apa, section apa isinya, kartu mana yang perlu terjemahan tidak resmi kalau ada).

## Hal lain yang perlu diingat

- **Mulai conversation baru untuk tiap deck baru** — sesi yang terlalu panjang bikin biaya token per-turn naik drastis karena harus reprocess seluruh histori. Kalau user minta nambah deck lagi di sesi yang sudah panjang, boleh diingatkan untuk buka sesi baru.
- Jangan pernah menebak-nebak teks efek kartu — kalau ragu, cari sumber (wiki/official) atau tandai eksplisit sebagai belum terverifikasi.
- Selalu verifikasi perubahan visual di browser (screenshot/computed style) sebelum bilang "selesai" — jangan cuma percaya kode "harusnya jalan".
