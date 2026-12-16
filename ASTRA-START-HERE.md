# Astra — start here (MoonPay edit environment)

Repo: https://github.com/JT-JIG/motion-design — run the edit in this environment.

## Setup (exact)
```bash
git clone https://github.com/JT-JIG/motion-design.git
cd motion-design
npm install
npm run browser   # downloads Remotion Chrome Headless Shell once
npm run typecheck
npm run still     # scaffold proof: out/still.png, 1920x1080
npm run dev       # Remotion Studio
npm run render    # out/moonpay.mp4, 32s, 1920x1080, 30fps
```

## Where things are
- Prompt (follow exactly, gates included): `00-PASTE-THIS-PROMPT.txt`
- MoonPay section: `moonpay/README.md`, composition code in `src/moonpay/`
- App clips/stills, logos, token logos, song, site copy: `materials/`
- Whop / spatial / grainy references: `references/`
- Tools/repos with assigned jobs: `GITHUB-REPOS.md`
- Shader ripple component (three.js): `src/moonpay/shader-animation.tsx`

## Asset rule (do not skip)
Remotion `staticFile()` only serves `public/`. `npm run dev/render/still` first copies
`materials/` and `references/` into `public/` automatically. In code use
`staticFile("materials/app-clips/01-new-choose-asset-charts.mp4")` etc.
Never reference `materials/...` directly as a URL.

## Versions
Dependencies are pinned in package.json (Remotion 4.0.550, React 19.3.1, GSAP 3.15.1,
Motion 15.0.3, three 0.187.0). Do not upgrade mid-edit; report any install blocker plainly.

## Gates (from the prompt — approval before spend)
1. Storyboard stills (10 frames) → wait approval.
2. First 5s proof → wait approval.
3. 5s chunks, approve each, stitch. Final 32s 1920x1080 30fps with sound,
   tool-per-shot log, sound cue sheet, phone QA.
Locked figures, no masks/zero/QR/wallet addresses on screen — see prompt.
