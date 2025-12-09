# Michael Maz - Career Consultant Website

A professional, dynamic, and animated website for career consultant Michael Maz, built with React and TypeScript.

## Features

- 🎨 Modern blue color theme
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🚀 Built with React 18 and TypeScript
- ⚡ Fast development with Vite

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
michealmaz/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3 (with CSS Variables)
- Intersection Observer API (for scroll animations)

## Admin Panel

To access the admin panel for managing company logos:

1. Navigate to `/?admin=true` in your browser
2. Default password: `admin2024`
3. You can add, edit, delete, and toggle active status of company logos
4. Changes are saved to localStorage

## Customization

The color theme can be customized by modifying the CSS variables in `src/index.css`:

```css
:root {
    --primary-blue: #2563eb;
    --secondary-blue: #1e40af;
    /* ... */
}
```

## License

© 2024 Michael Maz. All rights reserved.

