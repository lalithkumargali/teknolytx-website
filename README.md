# Teknolytx Website

**Where Technology Meets Analytics**

A modern, responsive website built with Next.js, React, TypeScript, and Tailwind CSS with a sleek dark theme.

## Features

- 🎨 Modern dark theme with gradient accents
- 📱 Fully responsive across all devices
- ⚡ Fast performance with Next.js 14
- 🎯 SEO optimized
- 🔧 Built with TypeScript for type safety
- 💅 Styled with Tailwind CSS
- 🌈 Gradient text effects and smooth animations

## Pages

- **Home** - Hero section, services overview, testimonials
- **About** - Company mission, vision, values, and story
- **Services** - Detailed service offerings with process workflow
- **Industries** - Industry-specific solutions
- **Contact** - Contact form and information

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Add the logo file:**
   - Save your logo image as `public/logo.png` in the project root
   - The logo should be a PNG with transparent background for best results

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
teknolytx-website/
├── app/
│   ├── about/
│   ├── contact/
│   ├── industries/
│   ├── services/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
├── public/
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Content

Update page content in the respective files under the `app/` directory.

### Branding

- Company name: **Teknolytx**
- Tagline: **Where Technology Meets Analytics**

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## License

Copyright © 2024 Teknolytx. All rights reserved.

## Support

For support, email info@teknolytx.com or visit our contact page.
