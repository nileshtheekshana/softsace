# SoftSace - Professional Software Development Website

A modern, responsive website for SoftSace, a software development company. The project is built with Next.js 16, TypeScript, and Tailwind CSS with comprehensive SEO optimization.

## Features

- **Modern Design**: Built with Next.js 16 and Tailwind CSS for a professional, responsive design
- **Multiple Sections**: Hero, Services, Portfolio, About, Contact, and Footer sections
- **SEO Optimized**: Comprehensive SEO setup including meta tags, structured data, sitemap, and robots.txt
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Professional Branding**: Clean design with professional color scheme
- **Fast Performance**: Optimized for speed and performance

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)
- **Icons**: Heroicons (SVG)
- **SEO**: Structured data, meta tags, sitemap, robots.txt

## SEO Features

- ✅ **Meta Tags**: Comprehensive title, description, and Open Graph tags
- ✅ **Structured Data**: JSON-LD schema markup for organization
- ✅ **Sitemap**: XML sitemap for search engine indexing
- ✅ **Robots.txt**: Proper crawling instructions
- ✅ **Social Media**: Twitter and Facebook optimization
- ✅ **Mobile Friendly**: Responsive design for all devices

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd softspace-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## Project Structure

```
softsace-website/
├── app/
│   ├── favicon.ico          # Custom favicon
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with comprehensive SEO metadata
│   └── page.tsx             # Main homepage with structured data
├── public/
│   ├── logo-no-bg.png       # Company logo
│   ├── logo.png             # Alternative logo
│   ├── sitemap.xml          # SEO sitemap
│   └── robots.txt           # Search engine crawling instructions
├── .github/
│   └── copilot-instructions.md  # Project documentation
└── README.md                # Complete project documentation
```

## Build and Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy on Vercel

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## Customization

### Branding
- Replace `public/logo-no-bg.png` and `public/logo.png` with your company logos
- Update colors in the Tailwind classes throughout the components
- Modify the favicon in `app/favicon.ico`

### Content
- Edit the text content in `app/page.tsx`
- Update contact information, services, and portfolio items
- Modify the footer links and social media URLs

### Styling
- Customize the design by modifying Tailwind classes
- Update the color scheme in `tailwind.config.ts`
- Add custom CSS in `app/globals.css`

## Services Offered

- **Web Development**: Responsive websites with modern technologies
- **App Development**: Native and cross-platform mobile applications
- **Bot Creation**: AI-powered chatbots and automation solutions
- **Custom Software**: Tailored software solutions for business needs

## Contact

For inquiries or custom development requests, please contact us at:
- Email: info@softsace.com
- Phone: +1 (555) 123-4567
- Location: San Francisco, CA
- Website: https://softsace.com

## License

This project is proprietary software for SoftSace.
