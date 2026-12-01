# Roomify: Full-Stack AI 3D Architectural Visualization Platform 🏛️🤖✨

**Roomify** is an AI-powered, full-stack 3D Architectural Visualization web application built with **React 19**, **React Router v8**, **TypeScript**, and **Tailwind CSS**, backed by serverless cloud compute and storage via **Puter.js** and **Puter Workers**. Users can upload 2D architectural floor plans, sketches, or blueprints and leverage AI generation pipelines to transform them into photorealistic 3D visualizations—complete with an interactive before-and-after comparison slider.

---

## 📂 Project Architecture & Directory Map

The project follows a modular, type-safe React Router v8 full-stack architecture with Docker containerization support:

```text
Roomify/
└── roomify/
    ├── .react-router/          # Auto-generated type definitions and route manifests
    ├── app/                    # Core React Router v8 application directory
    │   ├── routes/             # Full-stack route modules (loaders, actions, and UI views)
    │   ├── app.css             # Global Tailwind CSS stylesheet and theme tokens
    │   ├── root.tsx            # Root HTML shell, meta tags, and error boundaries
    │   └── routes.ts           # Centralized declarative route configuration
    ├── build/                  # Compiled client and server production bundles
    ├── components/             # Modular UI component architecture
    │   ├── ui/                 # Reusable atomic design primitives
    │   ├── NavBar.tsx          # Responsive top navigation bar
    │   └── Upload.tsx          # Architectural blueprint upload & AI ingestion pipeline
    ├── lib/                    # Puter.js SDK wrappers, AI worker clients, and utilities
    ├── public/                 # Static public assets and favicons
    ├── .dockerignore           # Docker build context exclusions
    ├── .env.example            # Safe environment variable reference template
    ├── .gitignore              # Git exclusion rules protecting .env.local & node_modules
    ├── Dockerfile              # Multi-stage production container configuration
    ├── package.json            # Dependencies and runtime scripts
    ├── react-router.config.ts  # React Router SSR / build settings
    ├── tsconfig.json           # Strict TypeScript compiler configuration
    └── vite.config.ts          # Vite bundler and plugin pipeline
```

---

## 🛠️ Comprehensive Tech Stack

### 🎨 Frontend & Interactive Experience
* **Core Framework:** React 19 & TypeScript
* **Routing & SSR:** React Router v8 (`@react-router/node`, `@react-router/serve`)
* **Build Engine:** Vite
* **Styling & Icons:** Tailwind CSS & Lucide React (`lucide-react`)
* **Interactive Visualization:** `react-compare-slider` for smooth, real-time side-by-side comparisons between uploaded 2D architectural layouts and AI-generated 3D renders

### 🤖 AI & Serverless Cloud Infrastructure
* **AI & Cloud Runtime:** **Puter.js (`@heyputer/puter.js`)** & **Puter Workers** powering serverless AI inference, background processing, authentication, and cloud storage
* **Containerization:** Production-ready `Dockerfile` for portable cloud deployment

---

## ✨ Key Features

* **AI-Powered 2D-to-3D Rendering:** Upload architectural floor plans or sketches and automatically generate high-fidelity 3D architectural visualizations using AI pipelines.
* **Interactive Before/After Slider:** Scrub smoothly between original architectural uploads and AI-rendered 3D spaces using `react-compare-slider`.
* **Cloud Asset Ingestion Pipeline:** Dedicated `Upload.tsx` workflow streaming architectural files directly to Puter cloud storage.
* **Serverless Worker Orchestration:** Offloads AI generation requests and backend logic to isolated Puter Workers for fast, non-blocking performance.
* **Type-Safe Full-Stack Routing:** End-to-end TypeScript inference across React Router v8 loaders, actions, and UI components.

---

## 🏃‍♂️ Local Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com
cd Roomify/roomify
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the example template into a local environment file and fill in your Puter configuration values:
```bash
cp .env.example .env.local
```

### 4. Start the Development Server
```bash
npm run dev
```
*Open your browser and visit `http://localhost:5173` to explore Roomify locally.*

### 🐳 Running with Docker (Optional)
```bash
docker build -t roomify-app .
docker run -p 3000:3000 roomify-app
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">
  <p><strong>Built with ❤️ By Adeel Ahmad</strong></p>
  <p><strong>Software Engineer & Full-Stack Developer</strong></p>
</div>
