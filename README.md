# Pokedex CLI

A command-line interface (CLI) application built with **TypeScript** and **Node.js** that connects to the PokéAPI. It simulates a game engine loop allowing users to navigate around map regions, explore location areas, encounter and capture wild Pokémon, and inspect their full battle statistics.

---
## 🛠️ Tech Stack

<p align="left">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/PokeAPI-EF5350?style=for-the-badge" alt="PokeAPI" />
  <img src="https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white" alt="Ubuntu" />
</p>


---

## 🚀 Features

*   **Interactive REPL Loop:** Implemented using Node's standard `readline` module with a persistent operational application state.
*   **Dynamic Map Navigation:** Paginate forward and backward through geographic regions using high-performance internal caching.
*   **Encounter & Catch Mechanics:** Real-time probability algorithms determine catch rates dynamically by calculating the target Pokémon's `base_experience`.
*   **Localized Pokedex Tracking:** View caught targets or look into specific attributes using clean structural mapping types (`Record<string, Pokemon>`).

---

## 💡 CLI Command Reference

| Command | Description |
| :--- | :--- |
| `help` | Displays explanations of all active runtime commands. |
| `map` | Fetches and presents the next 20 location zones. |
| `mapb` | Evaluates past cache parameters to display the previous 20 location zones. |
| `explore <area>` | Searches an exact zone location to discover spawning wild Pokémon. |
| `catch <pokemon>` | Throws a Pokéball at a wild target to run a capture roll simulation. |
| `inspect <pokemon>` | Provides height, weight, typing, and base stats for a caught companion. |
| `pokedex` | Extracts lists of all custom tracked Pokémon keys inside your current session. |
| `exit` | Clears the state buffer and cleanly shuts down the CLI program context. |

---

## 📦 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) installed on your local environment.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/alagiehafigue/mondex.git
   cd mondex
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

---

## ⚙️ Development Scripts

Use these standard commands configured inside the system's `package.json`:

*   **Build the application:** Compiles TypeScript source files inside the `src/` directory down into structural ES Modules under `dist/`.
    ```bash
    npm run build
    ```
*   **Start the application:** Executes the pre-compiled application bundle.
    ```bash
    npm run start
    ```
*   **Development mode:** Compiles and instantly launches your REPL application session.
    ```bash
    npm run dev
    ```
*   **Run Test Suite:** Runs automated engine assertions through the Vitest framework pipeline.
    ```bash
    npm run test
    ```

---

## 📋 Example Session Usage

```text
Pokedex > map
- Kanto Route 1
- Kanto Route 2
...

Pokedex > explore kanto-route-1
Exploring kanto-route-1...
Found Pokemon:
 - pidgey
 - caterpie

Pokedex > catch pidgey
Throwing a Pokeball at pidgey...
pidgey was caught!

Pokedex > pokedex
Your Pokedex:
 - pidgey

Pokedex > inspect pidgey
Name: pidgey
Height: 3
Weight: 18
Stats:
  - hp: 40
  - attack: 45
Types:
  - normal
  - flying

Pokedex > exit
```
