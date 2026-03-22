# 🩺 AI DOCTOR - Intelligent Clinical Analysis

AI Doctor is a state-of-the-art medical symptom analyzer built with a premium aesthetic and clinical precision. It leverages AI-powered prediction models to provide probability-ranked insights based on user symptoms and patient profiles.

![Landing Page Screenshot](https://raw.githubusercontent.com/placeholder-images/ai-doctor/main/hero.png)

## ✨ Features

- **Advanced AI Core**: High-precision symptom analysis trained on clinical datasets.
- **Premium UI/UX**: Ultra-modern interface with glassmorphism, smooth animations, and a tailored medical theme.
- **Secure & Private**: Data processing focused on privacy with local analysis capabilities.
- **Actionable Insights**: Probability-ranked diagnosis suggestions with precautionary advice.
- **Diagnostic Reports**: Generate and download printable summaries of your analysis.
- **Cross-Platform**: Seamless support for Windows, Linux, and macOS.

## 🛠️ Tech Stack

- **Frontend**: [React](https://reactjs.org/), [Vite](https://vitejs.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/).
- **Backend**: [Node.js](https://nodejs.org/), [Express](https://expressjs.com/), [Drizzle ORM](https://orm.drizzle.team/).
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode).
- **Monorepo Management**: [pnpm Workspaces](https://pnpm.io/workspaces).

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18 or later.
- **pnpm**: v9 or later (`npm install -g pnpm`).
- **PostgreSQL**: (Optional) For diagnosis history persistence.

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd AI-Doctor
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   DATABASE_URL="postgres://user:password@localhost:5432/ai_doctor" # Optional
   NODE_ENV="development"
   BASE_PATH="/"
   GROQ_API_KEY="your_api_key_here" # For enhanced AI predictions
   ```

### Running the Application

#### Option 1: One-Click (Windows)
Run the provided PowerShell script to start both the Frontend and API server simultaneously:
```powershell
./start-dev.ps1
```

#### Option 2: Manual (CLI)
Open two terminal windows/tabs:

**Terminal 1 (Backend API):**
```bash
cd artifacts/api-server
pnpm run dev
```

**Terminal 2 (Frontend App):**
```bash
cd artifacts/ai-doctor
pnpm run dev
```

The application will be accessible at **`http://localhost:3000`**.

## 📂 Project Structure

```text
├── artifacts/
│   ├── ai-doctor/      # Frontend React application
│   └── api-server/     # Backend Express API
├── lib/
│   ├── api-client/      # Generated API client
│   └── db/              # Shared database schema & client
├── scripts/             # Utility and test scripts
├── pnpm-workspace.yaml  # Monorepo configuration
└── start-dev.ps1        # Windows startup script
```

## ⚖️ Disclaimer

**Medical Disclaimer**: AI Doctor is designed for educational and informational purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
