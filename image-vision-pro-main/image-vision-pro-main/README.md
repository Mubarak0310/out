# 👁️ Iris Vision Pro

**Next-Generation Browser-Based Object Detection**

Iris Vision Pro is a high-performance, privacy-focused image intelligence platform. It leverages Google's COCO-SSD (Common Objects in Context - Single Shot MultiBox Detector) model via TensorFlow.js to perform real-time object detection directly in your browser.

![Iris Vision Pro Preview](https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070)

## ✨ Features

- **🛡️ Privacy First**: All image processing happens locally on your hardware. Images are never uploaded to any server.
- **🚀 High Performance**: Zero-latency inference powered by WebGL hardware acceleration.
- **🎯 Precise Detection**: Identifies 80+ object classes including people, vehicles, animals, and household items.
- **📊 Real-time Analytics**: Displays detection confidence scores and inference latency (ms).
- **🎨 Premium UI**: Modern, glassmorphic design system built with React, Tailwind CSS, and Framer Motion.

## 🛠️ Technology Stack

- **Core**: [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Machine Learning**: [TensorFlow.js](https://www.tensorflow.org/js) + [COCO-SSD](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) or [bun](https://bun.sh/)

### Installation

1. **Clone the repository** (if applicable) or navigate to the project folder:
   ```bash
   cd image-vision-pro
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # OR
   bun install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   # OR
   bun dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` to see Iris Vision Pro in action.

## 📦 Available Scripts

- `npm run dev` - Starts the development server.
- `npm run build` - Creates an optimized production build in the `dist` folder.
- `npm run lint` - Runs ESLint to check for code quality issues.
- `npm run preview` - Locally previews the production build.

## 📖 How to Use

1. **Launch**: Click "Get Started" on the landing page.
2. **Upload**: Drag and drop any image or click the upload area to select one.
3. **Analyze**: The system will automatically initialize the COCO-SSD model and begin inference.
4. **Interact**: Hover over detection items in the sidebar to highlight them on the image. Adjust the **Confidence Threshold** to filter results.

## ⚖️ License

Distributed under the MIT License. See `LICENSE` for more information.

---

Built with ❤️ by the Iris Team.
