# Quiz App — React

A trivia quiz built in React: pick a category/difficulty, answer multiple-choice
questions fetched from the Open Trivia Database, and see your score with
end-of-game statistics.

## Features

- **Trivia questions** from the Open Trivia DB (OpenTDB) API
- **Multiple-choice** flow with per-question feedback
- **Statistics** screen — score and answer breakdown at the end
- **Load more** / replay flow
- Responsive UI

## Tech Stack

- React (Create React App)
- Open Trivia Database API

## Getting Started

```bash
npm install
npm start        # http://localhost:3000
```

## Project Structure

```
src/
├── pages/        # Home, Quiz
├── components/    # Question, Statistics, LoadMore
└── App.js         # quiz state + OpenTDB fetch
```

## License

Personal/portfolio project. All rights reserved.
