# Emotivo

**Eat for the way you want to feel.** Emotivo is a small React app that links food to mood. Search for meals, build a menu, tell the app how you felt after eating, and it learns which meal to suggest the next time you want to feel happy, calm or energetic.

## How it works

1. **Search for food.** Type a dish or ingredient; results with photos come from the [Edamam](https://www.edamam.com/) recipe API.
2. **Build a menu.** Tap the meals you like to add them to your menu, then open **Create Menu**.
3. **Pick a target mood.** Answer *"How do you wanna feel?"* with Happy, Energetic or Calm, and Emotivo suggests the meal that most often led to that feeling.
4. **Give feedback.** After eating, answer *"How did you feel?"*. Your answer is stored with the meal, so the suggestions get better the more you use it.

## Features

- Recipe search with images via the Edamam API
- Select and deselect meals to build a menu
- Three moods: Happy, Energetic and Calm
- Mood-based meal recommendation based on past feedback
- Menu and feedback stored in Firebase Realtime Database

## Tech stack

React 17, React Router 5, Firebase Realtime Database, Edamam Recipe Search API, Create React App.

## Getting started

### Requirements

- Node.js 16 or newer
- A free [Edamam](https://developer.edamam.com/) Recipe Search API application (app ID and key)
- A [Firebase](https://firebase.google.com/) project with Realtime Database enabled

### Setup

```bash
git clone https://github.com/code1239/emotivo.git
cd emotivo
npm install
cp .env.example .env
```

Fill in `.env` with your Edamam credentials and your Firebase web app config (Firebase console → Project settings → Your apps), then start the app:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server |
| `npm run build` | Production build in `build/` |
| `npm test` | Run tests |

## Project structure

```
src/
├── App.js             # Food search page
├── AppRouter.js       # Routes and shared state
├── components/Food.js # Selectable meal card
├── pages/Menu.js      # Menu, mood selection and recommendations
└── util/firebase.js   # Firebase setup
```
