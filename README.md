# Cinematic Portfolio

A premium, dark-themed portfolio website for a photographer, videographer, and filmmaker built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Dark Cinematic Theme**: Immersive dark design with elegant typography
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Smooth Animations**: Subtle Framer Motion animations for cinematic feel
- **Portfolio Gallery**: Filterable work showcase
- **Project Details**: Individual project pages with galleries
- **Contact Form**: Functional contact form for collaborations
- **Support Section**: Buy Me a Coffee integration

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── layout.tsx          # Root layout
├── page.tsx           # Home page
├── globals.css        # Global styles
├── work/
│   ├── page.tsx       # Work gallery
│   └── [slug]/
│       └── page.tsx   # Project detail pages
├── about/
│   └── page.tsx       # About page
├── support/
│   └── page.tsx       # Support page
└── contact/
    └── page.tsx       # Contact page

components/
├── Navbar.tsx
├── HeroSection.tsx
├── FeaturedWorkCard.tsx
├── SectionHeader.tsx
├── AboutPreview.tsx
├── SupportSection.tsx
├── ContactForm.tsx
├── Footer.tsx
├── PortfolioGrid.tsx
├── ProjectHero.tsx
└── RelatedProjects.tsx
```

## Customization

### Content
- Replace placeholder text in components with your actual content
- Update contact information in `ContactForm.tsx` and `Footer.tsx`
- Modify project data in `PortfolioGrid.tsx` and project detail pages

### Images
- Replace placeholder images (`/placeholder-*.jpg`) with your actual work
- Add images to the `public/` directory
- Update image paths in components
- **Note**: All images referenced in the code are placeholders. Replace them with your actual portfolio images.

### Styling
- Customize colors in `tailwind.config.js`
- Adjust animations in component files
- Modify typography in `globals.css`

### Buy Me a Coffee
- Update the link in `SupportSection.tsx` and `support/page.tsx` with your actual Buy Me a Coffee URL

## Deployment

Build the project for production:

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or your preferred hosting platform.

## License

This project is open source and available under the [MIT License](LICENSE).