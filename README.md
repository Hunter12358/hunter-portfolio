# Hunter's Portfolio

A beautiful, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- 🎨 Modern, beautiful design with gradient effects
- 📱 Fully responsive on all devices
- ⚡ Lightning-fast performance with Vite
- 🌐 Optimized for static hosting on GitHub Pages
- ♿ Accessible and semantic HTML
- 🔄 Hot Module Replacement (HMR) for development

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

Before deploying, update the following in `src/utils/constants.js`:

```javascript
export const HUNTER_NAME = "Your Name";
export const GUESS_GAME_URL = "https://github.com/yourusername/your-game-repo";
export const CONTACT_EMAIL = "your.email@example.com";

export const SOCIAL_LINKS = {
  github: "https://github.com/yourusername",
};
```

Also update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/hunter-portfolio",
  "name": "your-portfolio-name"
}
```

## Deployment to GitHub Pages

### Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Create a new repository named `hunter-portfolio`
3. Clone it locally

### Step 2: Add Repository Remote
```bash
git remote add origin https://github.com/yourusername/hunter-portfolio.git
```

### Step 3: Deploy
```bash
# Build the project
npm run build

# Deploy to GitHub Pages
npm run deploy
```

### Step 4: Enable GitHub Pages
1. Go to repository Settings
2. Navigate to "Pages"
3. Under "Build and deployment":
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`

Your portfolio will be live at: `https://yourusername.github.io/hunter-portfolio`

## Project Structure

```
src/
├── components/        # React components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── ContactForm.jsx
│   └── Footer.jsx
├── utils/
│   └── constants.js   # Configuration file
├── assets/            # Images and static assets
├── tests/             # Test files
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

### Update Skills
Edit `src/components/Skills.jsx` to add or modify your skills and proficiency levels.

### Add Projects
Edit `src/components/Projects.jsx` to add more projects or ProjectCard components.

### Change Colors
Tailwind theme colors are defined in `tailwind.config.js`. Modify the `extend.colors` section.

### Update Images
Place images in `src/assets/` and reference them in `constants.js`.

## Technologies Used

- **React** 18.2.0 - UI library
- **Vite** 4.4.5 - Build tool
- **Tailwind CSS** 3.3.3 - Styling
- **Lucide React** 0.263.1 - Icons
- **PostCSS** 8.4.27 - CSS processing
- **Autoprefixer** 10.4.14 - Vendor prefixes

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests with Vitest
- `npm run deploy` - Deploy to GitHub Pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images
- Code splitting
- Lazy loading
- Minimal dependencies
- Gzip compression ready

## License

Feel free to use this template for your portfolio.

## Support

For issues or questions, create an issue in the repository.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
