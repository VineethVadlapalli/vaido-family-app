# Vaido Care: Family view (prototype)

Single-page, mobile-first design prototype for the adult child of a parent (60+) who gets
medicine reminder calls from their neighbourhood pharmacy through Vaido.

**Prototype, made-up data.** No login, no backend, no real data: everything comes from one
local JSON object in `frontend/src/data/careData.js`.

## Screens
- **Today**: parent name + photo placeholder, "Took tablets today?" (Yes / Not answered), next call time,
  weekly feeling (Better / Same / Worse), pharmacy with a "Call pharmacy" button.
- **Medicines**: name, how many, morning/afternoon/night, before/after food, "runs out on", food advice (Eat / Avoid).
- **Updates**: timeline of call events.

English / Telugu switch in the header. No medical advice: only "Your pharmacist will call" and "Talk to the doctor".

## Run
```
cd frontend
yarn install
yarn start
```

Stack: React, Tailwind, framer-motion, lenis, lucide-react. Fonts: Inter + Noto Sans Telugu.
Demo recording: `frontend/public/vaido-care-demo.webm`.
