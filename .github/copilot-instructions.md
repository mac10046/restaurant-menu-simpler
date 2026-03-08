# Copilot Instructions

## Restaurant Menu Web Application

This Next.js project creates a responsive restaurant menu website with JSON-driven content.

### Key Features
- Fully responsive Bootstrap 5 design
- Menu content from JSON file (public/menuData.json)
- Category-based navigation
- Logo and cover image customization
- Netlify deployment ready

### Customization
Edit `public/menuData.json` to:
1. Change restaurant name and description
2. Update logo and cover image URLs
3. Modify food categories
4. Add/edit menu items with prices and details

### Development Commands
- `npm install` - Install dependencies
- `npm run dev` - Start development server (localhost:3000)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Deployment
- **Netlify**: Uses `netlify.toml` for configuration
- Build command: `npm run build`
- Publish directory: `.next`

### File Structure
- `app/` - Next.js app pages and layouts
- `components/` - React components
- `public/` - Static files including menu data JSON
- `app/globals.css` - Global styles with custom CSS variables

### Mobile Responsive
- Fully responsive for mobile (< 480px), tablet (480-768px), and desktop (> 768px)
- Bootstrap 5 grid system used throughout
