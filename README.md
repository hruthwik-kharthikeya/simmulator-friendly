# Premium Dynamic Developer Portfolio 🚀

A highly interactive, modern, and premium developer portfolio built with a Vite-powered HTML and Vanilla JavaScript/CSS frontend. Designed specifically with simulator-friendliness and customizability in mind.

![Portfolio Banner](PROFILE.png)

## ✨ Features

- **Animated Welcome Intro**: Beautiful ink-pen SVG path drawing animation that elegantly transitions into the portfolio view.
- **Glassmorphic Dashboard Layout**: Interactive card interface with modular boxes (Bio, Titles, About) to showcase skills, experience, and background.
- **Full Customizability**:
  - Live edit text details directly on the UI using intuitive contenteditable fields.
  - Upload custom profile pictures and background images directly from the browser.
  - Scale typography size on the fly (name, bio, boxes).
- **Persistent State**: Changes made to text blocks, font sizes, profile images, and backgrounds are automatically persisted across reloads using `localStorage`.
- **Simulator & Mobile-Friendly Testing**:
  - **Dynamic QR Code**: Click "Scan to View on Mobile" to generate a real-time QR code.
  - **Custom Local IP configuration**: Easily update the local IP address if running on a localhost server so your external physical devices or emulators on the same network can access it instantly.

---

## 🛠️ Tech Stack

- **Bundler**: Vite 8.x
- **Core**: HTML5, Vanilla JavaScript (ES6 Modules)
- **Styling**: Vanilla CSS3 (Custom transitions, keyframes, grid, flexbox, variables)
- **Icons**: SVG inline icons

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 🔧 Installation & Running Locally

1. **Clone/Move to the project directory** (if you haven't already):
   ```bash
   cd d:/simmulator
   ```

2. **Install dependencies**:
   ```bash
   npm install --prefix frontend
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   - **Local Address**: `http://localhost:5173`
   - **Network Address**: Check the terminal output for the local network URL (e.g. `http://192.168.x.x:5173`) to view it on external devices or simulators.

---

## 📱 Simulator-Friendly Mode

To test on physical mobile devices or simulators (e.g., iOS Simulator, Android Emulator):
1. The server runs with the `--host` flag enabled, allowing external connections.
2. In the top-right settings menu, select **Scan to View on Mobile**.
3. Input your computer's exact local network IP address (e.g., `192.168.1.5`).
4. Scan the automatically regenerated QR Code with your mobile device or type the displayed network URL in your simulator browser.

---

## 📤 Pushing to Your Git Repository

To push this codebase to your own GitHub, GitLab, or Bitbucket repository, run the following commands in your terminal:

1. **Initialize Git** (already done locally in the workspace):
   ```bash
   git init
   ```

2. **Add Remote Origin URL**:
   Replace `<your-remote-repository-url>` with your actual Git repository link (e.g., `https://github.com/username/repo.git`):
   ```bash
   git remote add origin <your-remote-repository-url>
   ```

3. **Check/Rename main branch**:
   ```bash
   git branch -M main
   ```

4. **Push your code**:
   ```bash
   git push -u origin main
   ```
