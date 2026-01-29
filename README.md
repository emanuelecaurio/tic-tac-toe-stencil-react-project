# Modern Tic-Tac-Toe Project 🎮

A premium, highly interactive Tic-Tac-Toe game built with a modern **Core/App architecture**. This project demonstrates how to build a scalable component library using **Stencil.js** (Web Components) and consume it within a **React** application.

## 🏗️ Architecture

The project is split into two main modules to ensure separation of concerns and reusability:

```mermaid
graph TD
    subgraph "CORE (Stencil.js - Web Components)"
        TB[ttt-board] -->|contains| TS[ttt-square]
        TS -->|renders| SVGX[SVG Mark X]
        TS -->|renders| SVGO[SVG Mark O]
        CSS[SCSS Styles] --- TS
        CSS --- TB
    end

    subgraph "APP (Vite + React)"
        ReactApp[App.tsx] -->|imports| ReactWrap[ttt-board Wrapper]
        ReactWrap -.->|uses| TB
    end

    subgraph "Distribution"
        CoreBuild[dist/] -->|Npm Link/File| NodeModules[app/node_modules]
    end

    style CORE fill:#1e293b,stroke:#00d8ff,color:#fff
    style APP fill:#1e293b,stroke:#61dafb,color:#fff
```

### Modules Detail
- **`core/`**: A Stencil.js project that generates framework-agnostic Web Components. It handles the rendering logic, micro-animations (SCSS), and the visual design (Glassmorphism).
- **`app/`**: A Vite + React application that manages the game state, win logic, and overall user flow, using the components exported by the core.

## ✨ Features

- **Full TypeScript Support**: Type-safe development across both Core and App modules.
- **Premium Aesthetics**: Dark mode design with glassmorphism effects.
- **Advanced CSS Animations**: Uses CSS `@keyframes` for:
    - **SVG Path Drawing**: Symbols (X and O) are "drawn" dynamically when placed.
    - **Micro-interactions**: Scale and rotation effects on appearance.
    - **Victory Feedback**: Pulsing glow animations for the winning line.
- **Scalable Design**: Components are isolated and can be reused in any web framework.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. **Clone the repository** (or navigate to the folder)
2. **Install and Build the Core**:
   ```bash
   cd core
   npm install
   npm run build
   ```
3. **Install and Run the App**:
   ```bash
   cd ../app
   npm install
   npm run dev
   ```

## 🛠️ Development

- To work on components: `cd core && npm start` (Preview available at `http://localhost:3333`)
- To work on the game logic: `cd app && npm run dev`

---
Built with ❤️ using Stencil.js, React, SCSS and TypeScript.
