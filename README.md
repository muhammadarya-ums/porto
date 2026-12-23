# Muhammad Arya — portfolio

Personal portfolio of Muhammad Arya Putra Rhiswanto, informatics undergraduate at Universitas Muhammadiyah Surabaya and software engineer (full-stack, front-end, back-end).

Built with Next.js 16 (App Router, static export), React 19 and TypeScript. No UI library: plain CSS in `app/globals.css`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Where things are

| Path | What |
| --- | --- |
| `lib/data.ts` | All content: projects, house and PCB designs, experience, skills |
| `components/Hero.tsx` | Typing role text, window stack, count-up figures |
| `components/Work.tsx` | Project grid, role filter, hover-scroll screenshots |
| `components/Design.tsx` | AutoCAD house, Blender ROV and KiCad boards |
| `components/Motion.tsx` | Scroll progress, active nav link, reveal on scroll |
| `public/img` | Screenshots of the live sites (taken 23 Dec 2026), renders and photos |

Motion is turned off for visitors who set "reduce motion" in their system.
