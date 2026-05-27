# Tick-Tack-Toe

A simple **React** test project that implements the classic Tic-Tac-Toe game.

This project is meant for practicing React components, state management, and basic game logic.

## Features

- Classic 3x3 Tic-Tac-Toe board.
- Two-player turn-based gameplay.
- Win and draw detection.
- Reset / restart support.
- Clean React component structure.

## Requirements

- Node.js
- npm or yarn
- React

## Installation

```bash
git clone https://github.com/Proxima5559/Tick-Tack-Toe.git
cd Tick-Tack-Toe
npm install
```

If the project uses yarn:

```bash
yarn install
```

## Run the app

```bash
npm run dev
```

Or, if the project uses Create React App:

```bash
npm start
```

## Build for production

```bash
npm run build
```


## How it works

The board is rendered as a React component, and each click updates the game state. After every move, the app checks whether a player has won or whether the board is full. If no one has won, the next player takes a turn.

## Game rules

- Player X starts first.
- Players alternate turns.
- A player wins by placing three marks in a row, column, or diagonal.
- If all cells are filled and no player wins, the game ends in a draw.

## Development notes

This is a test project, so the implementation can stay simple and easy to extend. Possible future improvements include:
- a scoreboard,
- move history,
- AI opponent,
- mobile-friendly design,
- animations and sound effects.
