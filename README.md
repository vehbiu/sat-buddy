# SAT Buddy

A free website for practicing SAT Math and English questions. Pick a subject, answer questions, and see the explanation for each one.

<p align="center">
  <img src="docs/demo.gif" alt="SAT Buddy demo" width="820">
</p>

## Screenshots

| Home | Math |
| --- | --- |
| ![Home page](docs/home.png) | ![Math question](docs/math-explanation.png) |
| **Calculator** | **English** |
| ![Desmos calculator](docs/math-calculator.png) | ![English question](docs/english-explanation.png) |
| **Results** | **Mobile** |
| ![Session results](docs/stats.png) | <img src="docs/mobile-home.png" alt="Mobile layout" width="260"> |

> Screenshots use sample questions. The question bank isn't included in this repo.

## Features

- Math and English practice with random questions
- Multiple choice and typed-in answer questions
- Shows if you got it right, plus an explanation
- Built-in Desmos calculator you can drag around
- Results page with your score, accuracy, and time per question
- Print your results
- Works on phones

## Built with

- Next.js and React
- TypeScript
- Tailwind CSS
- MySQL with Drizzle ORM
- Bun

## Running it

You need [Bun](https://bun.sh) and Docker.

```bash
git clone https://github.com/vehbiu/sat-buddy.git
cd sat-buddy
bun install
cp .env.example .env
./start-database.sh
bun run db:push
bun run dev
```

Then open http://localhost:3000. You'll need to add your own questions to the database.

## License

[MIT](LICENSE)
