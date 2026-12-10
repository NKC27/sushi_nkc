# Sushiman

A landing page for a made-up Japanese food delivery brand. It's a single, fully responsive page with a hero, an about section, a popular dishes carousel, trending sushi and drinks, and a newsletter sign-up, all animated in as you scroll.

![The Sushiman hero: a piece of nigiri held in chopsticks next to the headline "Feel the taste of Japanese food"](docs/screenshots/hero.png)

I built it to practise turning a detailed design into a page: getting the layout, type and spacing right at every screen size, and working with a lot of image assets in Vite.

## The page

The popular food section has filter buttons, with the featured dish raised on a white card.

![Popular Food: filter buttons above three dish cards with ratings and prices](docs/screenshots/popular.png)

The trending sections pair a list with a large illustration, with a "Discover" badge where the two blocks meet.

![Trending sushi: a list of six types next to an illustration of a maki roll](docs/screenshots/trending.png)

On a phone the sections stack, and the navigation folds into a menu button.

<p align="center">
  <img src="docs/screenshots/mobile-menu.png" alt="The open phone menu" width="260">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-drinks.png" alt="The Japanese Drinks section on a phone" width="260">
</p>

## How it's built

- **Vite** for the dev server and the build. The images live in `src/assets`, and Vite gives each one a hashed file name when it builds, so browsers can cache them safely.
- **Plain HTML and CSS.** The CSS is split into one file per section (`src/css/sections/`), with colours and fonts set as variables in `style.css` and the breakpoints at 1024, 900 and 550px.
- **AOS** (Animate On Scroll) for the fade and slide-in effects. They're turned off for anyone who has reduced motion set on their device.
- **A little JavaScript** for the phone menu. It's a real button that tells screen readers whether the menu is open, closes when you pick a link, and closes on Escape.

```
index.html               the whole page
src/css/style.css        variables, shared helpers and the responsive rules
src/css/sections/        header, hero, about, popular, trending, subscribe, footer
src/js/script.js         scroll animations and the phone menu
src/assets/              illustrations and icons
```

## What I fixed when I came back to it

- **The Japanese Drinks section broke on phones.** The stylesheet targeted `.trending-drink`, but the HTML used `.trending-drinks`. Because of that one letter, the section never switched to the stacked phone layout, and its text ran off the right-hand edge. It also meant the section's background image never showed.
- **The phone menu button did nothing.** It was just an image. It's now a button that opens the menu.
- **There was dead code in the script.** It held lists of dishes and prices that the page never used. The page has its own copies, with different prices.
- **There were typos and a duplicate button.** "Make Sushi" is now "Maki Sushi", "Danggo" is now "Dango" and "Japense" is now "Japanese". I also removed a second "All" filter button.

The filter buttons are still just for show. Making them filter the dishes would be the next job.

## Running it locally

You'll need Node.js 18 or newer.

```bash
npm install
npm run dev
```

To build the site and preview the build:

```bash
npm run build
npm run preview
```
