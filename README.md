# Pokémon Memory Game

An interactive Pokémon-themed memory game built with **React**, **Tailwind CSS**, and the **PokéAPI**. Challenge your memory by selecting each Pokémon only once. Every selection shuffles the cards into new positions, testing your ability to remember previously selected Pokémon.

## Features

- **Dynamic 12-Card Grid:** Displays 12 Pokémon cards in a responsive 6×2 desktop layout, adapting to tablet and mobile screens.
- **Live Score Tracking:** Tracks your current score as you successfully select Pokémon that haven't been selected before.
- **Best Score Tracking:** Keeps track of your highest score to encourage continuous improvement.
- **Dynamic Card Shuffling:** Automatically randomizes card positions after every selection.
- **PokéAPI Integration:** Fetches Pokémon names and official artwork asynchronously from the PokéAPI.
- **Responsive Design:** Provides an adaptable gaming experience across desktop, tablet, and mobile devices.
- **Loading and Error Handling:** Handles API loading states and potential request errors.
- **Environment Configuration:** Uses environment variables to manage API configuration without exposing environment files in the repository.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development and component management |
| JavaScript (ES6+) | Game logic and application functionality |
| Tailwind CSS | Styling and responsive layouts |
| Vite | Development server and build tooling |
| PokéAPI | Pokémon data and artwork |

## Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # App title, current score, and best score
│   │   ├── GameHeader.jsx    # Game instructions and rules
│   │   ├── MainContent.jsx   # API fetching, shuffling, and card grid
│   │   └── PokemonCard.jsx   # Individual Pokémon card component
│   ├── App.jsx               # Root component and game state management
│   ├── index.css             # Global styles and Tailwind imports
│   └── main.jsx              # Application entry point
├── .env.example              # Example environment configuration
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/DavidKuria-M/pokemon-memory-game.git

cd pokemon-memory-game
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add the following configuration:

```env
VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2/pokemon
```

Alternatively, copy the `.env.example` file and configure it accordingly.

### 4. Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, typically:

```text
http://localhost:5173
```

## How to Play

1. Start the game with 12 Pokémon cards displayed on the board.
2. Select any Pokémon card to earn one point.
3. After each selection, the cards shuffle into new positions.
4. Remember the Pokémon you've already selected and avoid clicking them again.
5. Selecting a previously chosen Pokémon resets your current score to zero.
6. Try to achieve the highest possible score and beat your personal best.

## Build for Production

To generate an optimized production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## API Reference

This project uses the [PokéAPI](https://pokeapi.co/) to retrieve Pokémon information, including names and artwork.

## Author

**David Kuria Mwihia**

GitHub: [DavidKuria-M](https://github.com/DavidKuria-M)
