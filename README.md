# Remotion Video Render

Render video vertikal 720x1280, 30fps, 6 scene x 10 detik (60 detik) memakai Remotion di GitHub Actions.

## Cara pakai

1. Edit isi video di `src/scenes.json` (judul, teks, warna tiap scene).
2. Push ke branch `main`, atau buka tab **Actions** di GitHub lalu jalankan workflow **Render Video** secara manual.
3. Setelah selesai, unduh hasil MP4 dari bagian **Artifacts** pada run tersebut.

## Render lokal

```bash
npm install
npx remotion browser ensure
npm run render
```

Hasilnya ada di `out/video.mp4`.
