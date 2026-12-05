# Journey-Dori

Blog pribadi tentang perjalanan hidup. Situs statis, tanpa build step.

## Menjalankan
```
python3 -m http.server 8000
```
Buka http://localhost:8000

## Menambah cerita
1. Buat file `posts/nama-cerita.md` (Markdown sederhana: `##`, `>`, `-`, **tebal**, *miring*, gambar, tautan).
2. Daftarkan di `posts/index.json`: `slug` (sama dengan nama file), `title`, `date` (YYYY-MM-DD), `tags`, `summary`.

## Hosting gratis
Aktifkan GitHub Pages (Settings → Pages → branch `main`, folder `/`).

