# Portilo · Student Portfolio Template (Pakej Student RM129)

Template portfolio ringkas untuk pelajar / intern / fresh grad. Next.js + Tailwind, static export.

Demo: https://portilo-student-demo.vercel.app

## Cara buat untuk client baru (±1 jam kerja)

1. **Use this template** → buat repo baru untuk client (cth `portilo-client-aisyah`).
2. Edit **`portfolio.config.ts`** sahaja: nama, role, tagline, about, 3 stats, skills, 3 projek, email, WhatsApp, socials, warna tema.
3. Ganti fail dalam `public/`:
   - `photo.jpg` (gambar client, nisbah 4:5) → set `photo: "/photo.jpg"`
   - `cv.pdf` (CV client) → kekal `cvUrl: "/cv.pdf"`, atau `""` untuk sorok
   - `projects/*.jpg` (screenshot projek, 16:9) — pilihan, kosongkan `image` untuk guna nombor
4. Set `siteUrl` kepada subdomain client (cth `https://aisyah.pages.dev`).
5. `npm install && npm run dev` → semak → push → deploy (Cloudflare Pages: build `npm run build`, output `out`).

Tema: `theme.preset` = `"glass"` (gelap, default) atau `"clarity"` (cerah, sesuai IT/engineering).

Medan kosong (`""`) atau array kosong (`[]`) disorok automatik.

## Section
Hero (nama, role bertaip, status, CV, gambar) · About + 3 stats · Skills · 3 Projek · Contact · footer kredit Portilo (`showPortiloCredit`).

## Beza dengan pakej atas
Tiada Journey, Achievements, Experience timeline, Terminal, boot intro, custom domain. Itu untuk Basic/Pro/Premium.
