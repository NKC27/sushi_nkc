# Sushi NKC / Sushiman Website

A modern, responsive Japanese food landing page built with **HTML**, **CSS**, **JavaScript**, and **Vite**.
The project is designed as a clean front-end website for a fictional sushi/Japanese food brand called **Sushiman**.

The website includes a hero section, navigation menu, about section, popular food cards, trending sushi and drinks sections, newsletter subscription area, footer links, and animation effects using AOS.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Live Demo](#live-demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Running the Project Locally](#running-the-project-locally)
- [Build for Production](#build-for-production)
- [Preview Production Build](#preview-production-build)
- [How the Website Works](#how-the-website-works)
- [Main Sections](#main-sections)
- [Assets](#assets)
- [Styling](#styling)
- [JavaScript Functionality](#javascript-functionality)
- [Deployment](#deployment)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Project Overview

**Sushi NKC** is a front-end website project created to showcase a premium Japanese food and sushi delivery brand.

The goal of the project is to practise and demonstrate:

- Responsive website layout
- Modern UI design
- Clean HTML structure
- CSS styling and reusable design variables
- Asset management
- Vite development workflow
- Basic JavaScript imports
- AOS scroll animation integration
- Mobile-friendly page sections

The site has a premium restaurant feel, using bold imagery, Japanese-inspired typography, warm colours, and structured content sections.

---

## Live Demo

Add your live site link here once deployed:

```md
https://your-live-demo-link.com
```

Example deployment options:

- Vercel
- Netlify
- GitHub Pages

---

## Features

- Responsive landing page design
- Modern sushi restaurant style
- Hero section with Japanese-inspired visuals
- Navigation menu
- About section
- Popular food cards
- Trending sushi section
- Trending drinks section
- Newsletter subscription section
- Footer with social links
- Smooth scrolling
- AOS scroll animations
- Reusable CSS variables
- Organised assets folder
- Vite-powered local development

---

## Tech Stack

This project uses:

- **HTML5** - page structure
- **CSS3** - styling and responsive layout
- **JavaScript ES Modules** - imports and animation setup
- **Vite** - development server and build tool
- **AOS** - Animate On Scroll library
- **Google Fonts** - Playfair Display and Plus Jakarta Sans

---

## Project Structure

```bash
sushi_nkc/
│
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── sushi-9.png
│
├── src/
│   ├── assets/
│   │   ├── about_bg1.png
│   │   ├── about_bg2.png
│   │   ├── arrow-horizontal.svg
│   │   ├── arrow-left.svg
│   │   ├── arrow-right.svg
│   │   ├── arrow-up-right.svg
│   │   ├── arrow-vertical.svg
│   │   ├── check.svg
│   │   ├── facebook.svg
│   │   ├── hero.png
│   │   ├── instagram.svg
│   │   ├── japanese_drinks.png
│   │   ├── japanese_sushi.png
│   │   ├── menu.svg
│   │   ├── play-circle.svg
│   │   ├── popular_bg.png
│   │   ├── search.svg
│   │   ├── star.svg
│   │   ├── subscribe_bg.png
│   │   ├── sushi-1.png
│   │   ├── sushi-2.png
│   │   ├── sushi-3.png
│   │   ├── sushi-4.png
│   │   ├── sushi-5.png
│   │   ├── sushi-6.png
│   │   ├── sushi-7.png
│   │   ├── sushi-8.png
│   │   ├── sushi-9.png
│   │   ├── sushi-10.png
│   │   ├── sushi-11.png
│   │   ├── sushi-12.png
│   │   ├── twitter.svg
│   │   ├── user.png
│   │   └── vite.svg
│   │
│   ├── css/
│   │   ├── sections/
│   │   │   ├── header.css
│   │   │   ├── hero.css
│   │   │   ├── about.css
│   │   │   ├── popular.css
│   │   │   ├── trending.css
│   │   │   ├── subscribe.css
│   │   │   └── footer.css
│   │   │
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
└── README.md
```

---

## Getting Started

Follow these steps to run the project locally on your machine.

---

## Prerequisites

Before starting, make sure you have the following installed:

### 1. Node.js

Download and install Node.js from:

```bash
https://nodejs.org/
```

To check Node.js is installed, run:

```bash
node -v
```

To check npm is installed, run:

```bash
npm -v
```

### 2. Visual Studio Code

Download Visual Studio Code from:

```bash
https://code.visualstudio.com/
```

Recommended VS Code extensions:

- Live Server
- Prettier
- Auto Rename Tag
- HTML CSS Support
- JavaScript ES6 Snippets

---

## Installation

Clone the repository:

```bash
git clone https://github.com/NKC27/sushi_nkc.git
```

Go into the project folder:

```bash
cd sushi_nkc
```

Install project dependencies:

```bash
npm install
```

---

## Running the Project Locally

Start the Vite development server:

```bash
npm run dev
```

Vite will start a local development server.

You should see something similar to:

```bash
Local: http://localhost:5173/
```

Open that link in your browser.

---

## Build for Production

To create a production-ready version of the website, run:

```bash
npm run build
```

This will generate a `dist/` folder.

The `dist/` folder contains the optimised production files ready for deployment.

---

## Preview Production Build

After building the project, you can preview the production version locally:

```bash
npm run preview
```

This lets you test the final production build before deploying it.

---

## How the Website Works

The project is a static front-end website powered by Vite.

The main page is controlled by:

```bash
index.html
```

The styling is controlled by:

```bash
src/css/style.css
```

The JavaScript is controlled by:

```bash
src/js/script.js
```

The images and icons are stored inside:

```bash
src/assets/
```

The project uses CSS section files to keep the code organised. Each major page area has its own CSS file.

---

## Main Sections

### Header

The header includes:

- Logo
- Navigation links
- Search icon
- Mobile menu icon

Example links:

- Menu
- Food
- Services
- About Us

---

### Hero Section

The hero section is the first large section users see.

It includes:

- Main sushi image
- Japanese text styling
- Main heading
- Short introduction
- Order button
- How to Order button
- Customer statistics
- Testimonial quote

---

### About Us Section

The about section explains the brand mission.

It focuses on Japanese hospitality and the experience of bringing Japanese flavours to customers.

---

### Popular Food Section

This section displays featured food items such as:

- Chezu Sushi
- Original Sushi
- Ramen Legendo

Each card includes:

- Food image
- Food name
- Star rating
- Price

---

### Trending Sushi Section

This section highlights popular sushi types, including:

- Make Sushi
- Oshizushi
- Uramaki Sushi
- Nigiri Sushi
- Temaki Sushi
- Inari Sushi

---

### Trending Drinks Section

This section highlights Japanese drink options, including:

- Oruncha
- Sakura Tea
- Aojiru
- Ofukucha
- Kombu-cha
- Mugicha

---

### Newsletter Section

The newsletter section allows users to sign up for offers.

It includes:

- Email input field
- Get Started button
- Strong call-to-action text

---

### Footer

The footer includes:

- Brand name
- Navigation links
- Social media icons

---

## Assets

The project includes multiple images and SVG icons.

Examples include:

- Sushi food images
- Hero image
- Background images
- Social media icons
- Star rating icon
- Search icon
- Menu icon
- Arrow icons
- Check icons

Assets are imported and used throughout the page to create a polished visual design.

---

## Styling

The main stylesheet is:

```bash
src/css/style.css
```

This file imports smaller CSS files from:

```bash
src/css/sections/
```

The project uses CSS variables for reusable colours and fonts.

Example variables:

```css
:root {
  --playfair-display: 'Playfair Display', serif;
  --plus-jakarta-sans: 'Plus Jakarta Sans', sans-serif;
  --primary-color: #b1454a;
  --secondary-color: #121212;
  --color-white: #fff;
  --color-creamson: #fff0de;
}
```

This makes it easier to maintain a consistent design across the whole website.

---

## Fonts

The project uses Google Fonts:

- Playfair Display
- Plus Jakarta Sans

These fonts give the website a modern, premium feel.

---

## Responsive Design

The website includes media queries to make the layout work across different screen sizes.

Responsive breakpoints are included for:

- Large desktop screens
- Tablets
- Mobile devices

The layout adjusts sections such as:

- Header navigation
- Hero section
- About section
- Popular food cards
- Trending sections
- Newsletter form

---

## JavaScript Functionality

The main JavaScript file is:

```bash
src/js/script.js
```

This file imports:

- Images
- SVG icons
- AOS animation library

The project uses AOS to animate elements when they appear on screen.

AOS is initialised with:

```js
AOS.init({
  duration: 1000,
  offset: 100,
});
```

This creates smooth scroll-based animations throughout the page.

---

## Available Scripts

The following npm scripts are available:

### Start development server

```bash
npm run dev
```

Runs the app locally using Vite.

---

### Build project

```bash
npm run build
```

Creates a production-ready build inside the `dist/` folder.

---

### Preview production build

```bash
npm run preview
```

Previews the production build locally.

---

## Deployment

This project can be deployed using platforms such as:

- Vercel
- Netlify
- GitHub Pages

### Deploying to Vercel

1. Push the project to GitHub.
2. Go to Vercel.
3. Import the GitHub repository.
4. Keep the default Vite settings.
5. Click Deploy.

Recommended Vercel settings:

```bash
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

---

### Deploying to Netlify

1. Push the project to GitHub.
2. Go to Netlify.
3. Add a new site from Git.
4. Select the repository.
5. Use the following settings:

```bash
Build command: npm run build
Publish directory: dist
```

6. Click Deploy.

---

## Future Improvements

Possible improvements for this project:

- Add working mobile menu toggle
- Add smooth scroll navigation to each section
- Add a real order form
- Add a shopping basket
- Add menu filtering functionality
- Add contact form
- Add booking/reservation form
- Add food category filter buttons
- Add loading animations
- Add accessibility improvements
- Add SEO meta tags
- Add Open Graph social preview image
- Add a live deployment link
- Add form validation for the newsletter
- Add backend functionality for orders

---

## Accessibility Improvements to Consider

To make the project more accessible, future updates could include:

- Better alt text for all images
- Keyboard-accessible navigation
- Clear focus states for buttons and links
- Improved colour contrast where needed
- ARIA labels for icons
- Semantic HTML improvements
- Form labels for newsletter input
- Reduced motion option for animations

---

## SEO Improvements to Consider

Future SEO improvements could include:

- Page title optimisation
- Meta description
- Open Graph tags
- Twitter card tags
- Structured data for restaurant information
- Descriptive image alt text
- Better heading hierarchy
- Sitemap
- Robots.txt

---

## Common Issues

### Port already in use

If Vite says the port is already in use, stop the existing server or allow Vite to use another port.

You can also try:

```bash
npm run dev -- --host
```

---

### Images not showing

Make sure the image paths are correct and the assets are inside the correct folder:

```bash
src/assets/
```

If using Vite, imported assets should usually be referenced through JavaScript imports or valid relative paths.

---

### Dependencies not installing

Delete `node_modules` and `package-lock.json`, then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

On Windows PowerShell, use:

```bash
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

## Author

Created by **Nick Clarke**.

GitHub:

```bash
https://github.com/NKC27
```

Repository:

```bash
https://github.com/NKC27/sushi_nkc
```

---

## License

This project is currently for personal learning, portfolio use, and front-end practice.

Add a license file if you want to make the usage rights clear for other developers.

Suggested license:

```bash
MIT License
```

---

## Final Notes

This project is a good example of a clean static front-end website using Vite, HTML, CSS, JavaScript, and animation libraries.

It can be used as part of a web development portfolio to demonstrate:

- Landing page design
- Responsive layout
- Asset organisation
- CSS architecture
- JavaScript imports
- Vite workflow
- Front-end project setup
