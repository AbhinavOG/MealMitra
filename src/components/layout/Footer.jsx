const Footer = () => (
  <footer
    className="bg-light-surface-container border-t border-light-outline-variant py-8"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span
          data-design-text-token="title-md"
          className="font-headline text-title-md text-light-on-surface"
        >
          MealMitra
        </span>
        <span
          data-design-text-token="body-md"
          className="font-body text-body-md text-light-on-surface-variant"
        >
          • Sharing meals, spreading smiles.
        </span>
      </div>
      <div
        className="flex flex-wrap items-center gap-6"
      >
        <a
          href="/ngo-directory"
          className="font-label text-label-md text-light-on-surface hover:underline"
        >
          NGO Directory
        </a>
        <a
          href="/food-hero-directory"
          className="font-label text-label-md text-light-on-surface hover:underline"
        >
          Food Heroes
        </a>
        <a
          href="/join"
          className="font-label text-label-md text-light-on-surface hover:underline"
        >
          Join MealMitra
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;