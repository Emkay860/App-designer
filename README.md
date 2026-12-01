# React Native UI Designer

An interactive, drag-and-drop visual UI designer, live state simulator, and AI-assisted layout studio for **React Native** and **Expo**, built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, **Motion**, and the **Google GenAI SDK**.

---

## Project End Goal

The long-term goal of **React Native UI Designer** is to bridge the gap between visual mobile prototyping and production React Native / Expo engineering. Rather than treating UI design and application logic as separate steps, the project aims to provide a unified, browser-based studio where developers and designers can:

1. **Visually compose multi-screen mobile architectures** with real flexbox layout semantics (`SafeAreaView`, `ScrollView`, `View`, `Card`, inputs, navigation bars, and charts).
2. **Prototype real interactivity before writing boilerplate**—wiring local screen state, form bindings, conditional text interpolation, and multi-screen navigation directly in the browser.
3. **Accelerate iteration with AI**—generating full screens or re-styling individual components from natural-language prompts using Gemini models.
4. **Export clean, idiomatic production code**—moving toward complete, downloadable Expo / Expo Router project scaffolds with bidirectional code-to-canvas sync, cloud project persistence, and team collaboration.

---

## Current Features & App Details

### Workspace & Screen Management
- **Multi-Screen Projects**: Create new screens, switch between active screens, rename screens inline (via the pencil icon or double-clicking a screen name), and delete screens.
- **Starter Templates**: Load pre-built **Login Screen** and **Financial Dashboard Grid** templates with pre-wired states and component trees.
- **Device Frame Simulator**: Preview designs across preset device dimensions—**iPhone 15 Pro** (`393×852`), **iPhone SE** (`375×667`), **Google Pixel 8** (`412×892`), **Galaxy S24 Ultra** (`412×900`), **iPad Mini** (`580×820`), **iPad Pro 11"** (`720×980`), or **Custom Device** with live editable width and height.

### Visual Builder & Component System
- **Element Palette**: Insert `Heading`, `Text`, `Button`, `TextInput`, `Switch`, `Image`, `Icon` (searchable Lucide icon picker), `Card`, `View`, `Horizontal Row`, and `ListItem` nodes into container components. Additional primitives (`SafeAreaView`, `ScrollView`, `Checkbox`, `Header`, `TabBar`, `FAB`, `Chart`) are also supported in the renderer and AI generator.
- **Custom Component Library**: Save any non-root component subtree to a reusable **My Custom Library** and insert copies into any container across screens.
- **Component Outline & Layer Controls**: Inspect the nested component tree, drag-and-drop to reorder/reparent nodes, move layers up/down, duplicate, or delete components using either the outline or the floating draggable toolbar.
- **Style & Prop Inspector**: Configure flexbox layout (`flexDirection`, `justifyContent`, `alignItems`, `gap`), spacing (padding/margin), sizing, colors, borders, typography, text labels, placeholders, image URLs, and vector icons.

### Interactivity & Live Play Mode
- **Screen State Engine**: Define typed local state variables (`string`, `boolean`, `number`) per screen.
- **Data Bindings**: Bind `TextInput` and `Switch` values to state variables, and interpolate state into text via `{variableName}` syntax.
- **Press Interactions (`onPress`)**: Attach `alert`, `toggleState`, `setState`, `incrementState`, or `navigate` (cross-screen transitions) actions to components.
- **Live Play Mode**: Toggle between **Design Workspace** and **Live Play Mode** to test inputs, toggles, alerts, navigation, and inspect live state values in real time.

### AI Visual Layout Assistant (`/api/generate-ui`)
- Powered server-side by `@google/genai` with selectable models (`gemini-3.5-flash` and `gemini-3.1-pro-preview`).
- **Screen Generation Mode**: When no component is selected, generates a full component tree and screen state definitions from a text prompt.
- **Component Styling Mode**: When a component is selected, updates that component's `styles` and `props` based on your prompt.

### Code Exporter
- Generates React Native TSX code for the active screen (`<ScreenId>Screen.tsx`) or an `App.tsx` React Navigation stack entry snippet.
- Supports switching between **React Native `StyleSheet`** and **NativeWind / Tailwind `className`** output, with one-click clipboard copy.

---

## Tech Stack & Project Structure

- **Framework**: Next.js `15.4.9` (App Router, `standalone` output)
- **UI & Animation**: React `19.2`, Tailwind CSS `v4`, `motion/react`, `lucide-react`
- **AI Integration**: `@google/genai` (`^2.4.0`)
- **Language**: TypeScript `5.9`

```text
├── app/
│   ├── api/generate-ui/route.ts   # Server-side Gemini endpoint for screen/component generation
│   ├── globals.css                # Tailwind CSS v4 entry
│   ├── layout.tsx                 # Root HTML layout & metadata
│   └── page.tsx                   # Main visual designer, simulator, state engine & code exporter
├── hooks/
│   └── use-mobile.ts              # Viewport breakpoint helper hook
├── lib/
│   └── utils.ts                   # cn() class merging utility
├── .env.example                   # Environment variable template
├── metadata.json                  # App metadata & capabilities
└── next.config.ts                 # Next.js configuration (image remotePatterns, HMR guard)
```

---

## Local Setup

### Prerequisites
- **Node.js** 20+ (or **Bun**)
- **npm** (or `bun`)
- A **Google Gemini API key** (required only for the AI Layout Assistant; manual design, Live Play Mode, and code export work without it)

### Installation & Running

1. **Install dependencies**:
   ```bash
   npm install
   # or: bun install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set your Gemini API key:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   APP_URL="http://localhost:3000"
   ```
   > **Security note**: Never expose `GEMINI_API_KEY` with a `NEXT_PUBLIC_` prefix. All Gemini requests are executed server-side in `app/api/generate-ui/route.ts`.

3. **Start the development server** (runs on port `3000`):
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Lint & production build**:
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Setup & Current Limitations

Please note the following architectural and setup constraints in the current version:

1. **AI Features Require `GEMINI_API_KEY`**:
   - Without a valid `GEMINI_API_KEY` configured in `.env.local` (or your hosting environment's secrets), calls to `/api/generate-ui` will return a `500` error. All non-AI builder features remain functional.
2. **Browser-Only Persistence (`localStorage`)**:
   - Saved projects (`react_native_ui_designer_project`) and custom components (`saved_custom_components`) are persisted only in browser `localStorage`. Clearing site data or switching browsers/devices will not carry over projects, and there is no backend database or user authentication yet.
3. **Single-Screen Code Export Scope**:
   - The Code tab exports the currently active screen component (`<ScreenId>Screen.tsx`) or a minimal `App.tsx` stack wrapper referencing that screen. It does not yet export a complete downloadable multi-screen Expo project ZIP or `package.json`.
4. **Partial NativeWind / Tailwind Mapping**:
   - Some composite elements (`Button` inner text, `Header`, `TabBar`, `ListItem`) still emit `styles.*` references when **NativeWind / Tailwind** mode is selected, and certain React Native style properties may require manual cleanup in a real NativeWind project.
5. **Web-Simulated Native Runtime**:
   - The interactive canvas renders React Native primitives using standard HTML/CSS equivalents in the browser. Native-only behaviors (hardware safe-area insets, keyboard avoidance, platform-specific shadows/elevation, and `Alert.alert`) are approximated for web preview.
6. **No Undo / Redo History Stack**:
   - Canvas, style, and hierarchy edits apply immediately to state; multi-step undo/redo history is not yet implemented.
7. **Browser Dialog Prompts & Iframe Constraints**:
   - Certain actions (naming custom components, confirming custom component deletion, save/load notifications, and simulated alerts) use browser `prompt()`, `confirm()`, or `alert()`, which may be suppressed inside strict sandboxed iframes.
8. **Environment-Specific `next.config.ts` Behavior**:
   - When `DISABLE_HMR=true` is set in the environment, webpack file watching is disabled by design.
   - Next.js image optimization `remotePatterns` currently allows `picsum.photos`; canvas `Image` nodes render via `<img>` to allow arbitrary URLs during prototyping.

---

## How to Contribute

Contributions that improve reliability, modularity, and Expo code fidelity are welcome.

### Contribution Workflow
1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Keep changes focused and ensure TypeScript, ESLint, and the Next.js build pass cleanly before opening a pull request:
   ```bash
   npm run lint
   npm run build
   ```
3. Follow the project conventions:
   - Use **TypeScript** with top-level imports.
   - Style UI with **Tailwind CSS v4** utilities (no separate component CSS files or inline `<style>` hacks).
   - Use **`lucide-react`** for all UI icons.
   - Keep all AI SDK calls and secrets strictly server-side inside `app/api/*`.

### High-Impact Areas to Help With
- **Modularizing `app/page.tsx`**: Splitting the templates, state engine, code generator, sidebar panels, canvas renderer, and property inspector into dedicated modules under `components/` and `lib/`.
- **Full Multi-Screen Expo Export**: Generating and downloading a complete `.zip` project with `app.json`, `package.json`, Expo Router file structure, and all screens wired together.
- **Complete NativeWind / Tailwind Codegen**: Expanding style-to-className translation across all layout, spacing, typography, and composite components.
- **Undo / Redo History**: Adding a command/snapshot history stack for canvas and inspector edits.
- **Replacing Native Browser Popups**: Converting remaining `alert`/`confirm`/`prompt` calls into accessible in-app modals.
- **Expanded Component Primitives**: Adding support for `FlatList`, `Modal`, `ActivityIndicator`, `Slider`, and `Pressable` in both the canvas and code exporter.
- **Cloud Persistence & Testing**: Adding optional database persistence and unit/E2E tests for code generation and tree mutations.
