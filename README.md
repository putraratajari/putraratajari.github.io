# Putra Rat Ajari Portfolio — v2.2 Final (Keep Current Design)

This build intentionally preserves the current live visual design and hero section while adding final content and technical polish.

## Included improvements

- Natural English wording, including **1.4M-Row Data Processing Pipeline**
- SIPERI 2.0 summary: **Purpose / Build / Platform** + live-project link
- **GitHub Actions — Scheduled Workflow Automation**
- **Automated Budget & Document Validation** with Budget/Pagu and ABT Lintor use cases
- Power BI caption and source-dataset disclaimer
- PRA favicon and web manifest
- 1200×630 Open Graph/social preview based on the preferred current hero design
- Canonical URL, meta description, Open Graph/Twitter metadata, and structured data
- Improved keyboard focus/accessibility states
- GitHub profile link

## Deployment

Upload the contents of the UPDATE ONLY package to the root of `putraratajari.github.io`, replacing files with the same names. The existing `documents/` and unchanged project images do not need to be re-uploaded.

## v2.3: SIPERI flagship section (Nov 2026)

- New section `#siperi` (after About) with a muted, looping demo recorded from https://siperi.id/
- Video: `assets/siperi-demo.mp4` (H.264, ~1.4 MB), poster: `assets/siperi-poster.webp`
- Autoplays only while visible, never when the visitor prefers reduced motion, and has a Pause/Play button
- The old "SIPERI 2.0 / Google Sites" card was removed; automation projects renumbered 08–09

## Update lokal (cara cepat)

Folder lokal: `D:\ANTIGRAVITY\putraratajari.github.io`

1. Edit `index.html`, `assets/styles.css`, atau `assets/script.js`.
2. Preview: jalankan `npx serve .` di folder ini, lalu buka alamat yang muncul (biasanya http://localhost:3000).
3. Jika CSS/JS diubah, naikkan angka `?v=` di `index.html` agar browser tidak memakai cache lama.
4. Terbitkan: `git add -A`, `git commit -m "..."`, `git push`. GitHub Pages memperbarui putraratajari.com dalam 1–2 menit.

Mengganti video SIPERI: timpa `assets/siperi-demo.mp4` (format MP4/H.264, usahakan < 5 MB) dan `assets/siperi-poster.webp` dengan nama yang sama.

## v2.4: ikon, pratinjau link, dan tidak diindeks mesin pencari (Nov 2026)

- Favicon (`assets/favicon.svg`, `favicon-32.png`), ikon Apple/Android (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`).
- Kartu pratinjau link 1200×630 (`assets/social-preview.png`) untuk WhatsApp, LinkedIn, Facebook, X.
- `<meta name="robots" content="noindex, nofollow, noarchive">`: situs tetap bisa dibuka lewat putraratajari.com, tetapi tidak dicantumkan di Google, Bing, Yahoo, DuckDuckGo. Jangan menambah `Disallow` di robots.txt (mesin pencari harus bisa membaca tag ini). Untuk tampil lagi di pencarian, ganti isinya menjadi `index, follow`.
