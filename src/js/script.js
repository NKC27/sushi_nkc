import AOS from 'aos';
import 'aos/dist/aos.css';

// Scroll animations. AOS adds a class to each [data-aos] element as it scrolls
// into view, and the CSS animates it in.
AOS.init({
  duration: 1000,
  offset: 100,
  disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

// Mobile menu: the menu button shows and hides the same links as the desktop
// menu, and closes again when a link is chosen or Escape is pressed.
const nav = document.querySelector('.header__nav');
const menuButton = document.querySelector('.header__menu-toggle');
const menu = document.querySelector('#site-menu');

function setMenuOpen(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('is-open'));
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
