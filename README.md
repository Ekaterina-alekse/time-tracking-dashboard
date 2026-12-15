# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

### Screenshot

| Desktop version | Mobile version |
|-----------------|----------------|
| ![Desktop](./screenshots/desktop.png) | ![Mobile](./screenshots/mobile.png) |


### Links

[GitHub Pages Link](https://ekaterina-alekse.github.io/time-tracking-dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- BEM naming convention
- Custom CSS properties
- CSS Grid & Flexbox layouts
- Mobile-first workflow and fluid typography (clamp())
- Vanilla JS (Fetch API, DOM updates, JSON)
- Accessibility states (aria-pressed, keyboard focus)

### What I learned

During this project, I focused on combining complex responsive layouts with asynchronous data fetching:
- CSS Grid Architecture: I practiced building an asymmetric 4-column desktop dashboard where the user profile card spans two rows (grid-row: span 2) while keeping the layout resilient to content overflow using grid-auto-rows and flex-wrap.
- Asynchronous Data & Caching: Instead of hardcoding all timeframes in HTML, I used the Fetch API to load data from a local data.json file once on page load, caching the array in memory for instant UI updates without extra network requests.
- Card Overlay Technique: I achieved the layered card look cleanly without absolute positioning by applying background colors and SVG icons to the outer card container and offsetting the inner content block with padding-block-start and flex-grow: 1.
- Accessibility (A11y): I ensured smooth keyboard navigation (:focus-visible) and implemented dynamic aria-pressed states on timeframe buttons so screen readers accurately announce the active filter.


## Author

- GitHub: [Ekaterina-alekse](https://github.com/Ekaterina-alekse)
- Frontend Mentor: [@Ekaterina-alekse](https://www.frontendmentor.io/profile/Ekaterina-alekse)

