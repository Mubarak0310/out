# CottonGuard - AI Cotton Leaf Diagnostics

CottonGuard is an AI-powered tool designed to detect diseases in cotton plant leaves instantly using vision models.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository** (if you haven't already):
   ```sh
   git clone <repository-url>
   cd cotton-leaf-diagnostics-main
   ```

2. **Install dependencies**:
   ```sh
   npm install
   ```

### Running the Project

1. **Start the development server**:
   ```sh
   npm run dev
   ```
   The app will be available at `http://localhost:8080/`.

2. **Build for production**:
   ```sh
   npm run build
   ```
   The production-ready files will be in the `dist/` directory.

3. **Preview the production build**:
   ```sh
   npm run preview
   ```

## 🛠️ Technologies Used

- **Vite**: Next-generation frontend tooling.
- **React**: For building the user interface.
- **TypeScript**: For type-safe development.
- **Tailwind CSS**: For utility-first styling.
- **shadcn/ui**: Reusable UI components.
- **Groq API**: Powering the AI vision analysis using `meta-llama/llama-4-scout-17b-16e-instruct`.

## 📄 License

This project is open-source and available for agricultural diagnostic purposes.
