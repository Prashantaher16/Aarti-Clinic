# Aarti Multi Speciality Polyclinic

A modern, fast, and fully responsive medical clinic website built for Dr. Viraj Sonawane.

## Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS (custom config & variables)
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond (Headings) & DM Sans (Body text)

## Project Structure

```
├── public/              # Static assets (favicon)
├── src/
│   ├── components/      # Reusable UI components (Navbar, Footer, etc.)
│   ├── pages/           # Route-level components (Home, About, etc.)
│   ├── App.jsx          # Root component with routing setup
│   ├── main.jsx         # React entry point
│   └── index.css        # Global CSS, variables, and Tailwind directives
├── index.html           # HTML template with SEO tags
├── tailwind.config.js   # Custom theme configuration
└── vite.config.js       # Vite configuration
```

## Setup Instructions

Make sure you have Node.js installed.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Key Features

- **Dynamic Animations:** Staggered fade-ups, counter animations, and an auto-scrolling review carousel using Framer Motion.
- **Responsive Design:** Fully optimized for mobile, tablet, and desktop devices.
- **Custom Theme:** A bespoke color palette emphasizing trust and warmth (Teal Green + Warm Gold).
- **SEO Optimized:** Metadata, Open Graph tags, and semantic HTML built in.
- **Component-Driven:** Clean, modular structure making it easy to add or update content.
