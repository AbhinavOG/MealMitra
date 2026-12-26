// Resolve public asset paths against Vite's base URL so they work on both
// localhost ('/') and GitHub Pages ('/MealMitra/').
export const assetUrl = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
