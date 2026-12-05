# ROOK

A red-and-black design studio site. One page, set in Inter, built to read clearly on a phone, a laptop, and a large screen.

**Live:** [rook-rho-lime.vercel.app](https://rook-rho-lime.vercel.app)

**Source:** [github.com/Mrehankamboh/rook](https://github.com/Mrehankamboh/rook)

## The page

| Section | What it holds |
| --- | --- |
| Hero | Headline, studio line, and the three calls to action |
| Services | Identity, websites, art direction, motion |
| About | The practice, in one column beside a plate |
| Projects | Marrow & Co, Redline Press, Campo, Sable Hotel |
| Experience | A short record of the studio, 2014 to now |
| Art | Five plates |
| Contact | A note to the studio. The form stays in the browser |
| Footer | Visit line, index, and the ROOK wordmark |

The projects and the studio are fictional.

## Stack

- [Next.js](https://nextjs.org/) 16, App Router, React 19
- TypeScript
- Tailwind CSS 4
- Inter, loaded with `next/font`
- Framer Motion for the opening cover, the headline reveal, and the nav marker

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

The production site is deployed on Vercel from this repository: [rook-rho-lime.vercel.app](https://rook-rho-lime.vercel.app).
