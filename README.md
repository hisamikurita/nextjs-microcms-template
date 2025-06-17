# nextjs-microcms-template

## 👨‍💻 Technorogy

- Frontend: Next.js / TypeScript / Tailwind
- Backend: microCMS

#### 🗂️ Frontend Librarys

- [next-export-optimize-images](https://github.com/dc7290/next-export-optimize-images) (enables `next/image` in `output: "export"` environments for optimized images)
- [svgr](https://react-svgr.com/) (for SVG as React Components)

## 🐶 Usage Environment

- Node.js >= 22.15.0
- npm

## 😌 Local Environment Setup

1. create `.env.local`

```bash
cp .env.example .env.local
```

2. variables paste value `.env.local`

3. package install

```bash
npm install
```

4. start environment

```bash
npm run dev
```

5. open <http://localhost:3000/>

## ✏️ Linter

```bash
npm run markuplint
```

```bash
npm run lint
```

Lint is executed at pre-commit time using husky. If you install the [Recommended Vscode Extensions](/?tab=readme-ov-file#-recommended-vscode-extensions) below, Lint will also run on vscode save.

## 💻 Recommended Vscode Extensions

- [Markuplint](https://marketplace.visualstudio.com/items?itemName=yusukehirao.vscode-markuplint)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## 👀 Document

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind](https://tailwindcss.com/)
- [microCMS](https://microcms.io/)
