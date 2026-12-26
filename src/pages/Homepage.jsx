import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const Homepage = () => (
  <main className="flex-1 mm-page-enter">
    {/* Section 2: Hero Section */}
    <section className="relative overflow-hidden">
      <img
        src={assetUrl('assets/images/hero-food-sharing.jpg')}
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
        aria-hidden="true"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-light-background/80"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl flex flex-col gap-6">
          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            data-design-text-token="display-lg"
            className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
          >
            Good food. Shared with purpose.
          </h1>
          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface max-w-prose text-pretty"
          >
            MealMitra connects people and organisations with surplus food to help those in need.
          </p>
          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <Link
              href="/ngo-directory"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-7 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                volunteer_activism
              </span>
              <span data-design-text-token="label-lg">Find an NGO</span>
            </Link>
            <Link
              href="/add-surplus-food"
              data-component-id="button-food-hero"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-7 py-3 rounded-md bg-light-secondary-strong text-light-on-secondary-strong font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-strong focus-visible:ring-offset-2 transition-colors duration-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                restaurant
              </span>
              <span data-design-text-token="label-lg">Share Surplus Food</span>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Section 3: Platform Benefits */}
    <section className="bg-light-surface-container border-y border-light-outline-variant py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="sr-only"
        >
          How MealMitra Helps
        </h2>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex items-start gap-4"
          >
            <span
              className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-light-primary-container text-light-on-primary-container"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                eco
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Reduce Food Waste
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant mt-1"
              >
                Keep fresh surplus meals out of bins and on community plates.
              </p>
            </div>
          </div>

          <div
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex items-start gap-4"
          >
            <span
              className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-light-secondary text-light-on-secondary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                groups
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Support Communities
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant mt-1"
              >
                Help nearby NGOs reach more families with warm, nutritious food.
              </p>
            </div>
          </div>

          <div
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex items-start gap-4"
          >
            <span
              className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-light-info text-light-on-info"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                handshake
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Build a Kinder Society
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant mt-1"
              >
                Connect restaurants, hostels, and homes directly with trusted volunteers.
              </p>
            </div>
          </div>

          <div
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex items-start gap-4"
          >
            <span
              className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-light-warning text-light-on-warning"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                sentiment_satisfied
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Spread Smiles
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant mt-1"
              >
                Turn every extra meal into a moment of care and dignity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Section 4: Available Food Nearby */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
      >
        <div>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
          >
            Available Food Nearby
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant mt-1"
          >
            Fresh surplus meals ready for collection by NGOs in Bengaluru.
          </p>
        </div>
        <Link
          href="/food-hero-directory"
          className="inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-md bg-light-surface-container border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span data-design-text-token="label-md">Browse all Food Heroes</span>
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </Link>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
      >
        {/* Card 1: Vegetable Pulao */}
        <article
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between h-full"
        >
          <div>
            <img
              src={assetUrl('assets/images/vegetable-pulao.jpg')}
              alt="Fresh Vegetable Pulao in a stainless steel tray"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 flex flex-col gap-3">
              <header className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-light-on-surface"
                  >
                    Vegetable Pulao
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-light-on-surface-variant"
                  >
                    Food Hero: The Green Plate
                  </p>
                </div>
                <span
                  data-component-id="badge-status-fresh"
                  data-component-type="badge"
                  data-component-variant="success"
                  role="status"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-label-md"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span data-design-text-token="label-sm">Fresh</span>
                </span>
              </header>
              <div
                className="flex flex-col gap-2 text-light-on-surface-variant pt-1"
              >
                <p
                  className="flex items-center gap-2 font-body text-body-md"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span data-design-text-token="body-md">
                    Koramangala, Bengaluru
                  </span>
                </p>
                <p
                  className="flex items-center gap-2 font-body text-body-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    inventory_2
                  </span>
                  <span data-design-text-token="body-md">
                    Quantity: 25 meals
                  </span>
                </p>
                <p
                  className="flex items-center gap-2 font-body text-body-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span data-design-text-token="body-md">
                    Best before: Today, 8 PM
                  </span>
                </p>
              </div>
            </div>
            <footer
              className="px-6 pb-6 pt-2"
            >
              <Link
                href="/food-hero-detail"
                className="w-full inline-flex items-center justify-center min-h-[52px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">View Details</span>
              </Link>
            </footer>
          </div>
        </article>

        {/* Card 2: Chapati */}
        <article
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between h-full"
        >
          <div>
            <img
              src={assetUrl('assets/images/chapati-sabzi.jpg')}
              alt="Freshly made whole-wheat chapatis stacked neatly"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 flex flex-col gap-3">
              <header className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-light-on-surface"
                  >
                    Chapati
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-light-on-surface-variant"
                  >
                    Food Hero: Sri Sai Mess
                  </p>
                </div>
                <span
                  data-component-id="badge-status-hurry"
                  data-component-type="badge"
                  data-component-variant="warning"
                  role="status"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-warning text-light-on-warning font-label text-label-sm shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-label-md"
                    aria-hidden="true"
                  >
                    hourglass_top
                  </span>
                  <span data-design-text-token="label-sm">Hurry</span>
                </span>
              </header>
              <div
                className="flex flex-col gap-2 text-light-on-surface-variant pt-1"
              >
                <p
                  className="flex items-center gap-2 font-body text-body-md"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span data-design-text-token="body-md">
                    Indiranagar, Bengaluru
                  </span>
                </p>
                <p
                  className="flex items-center gap-2 font-body text-body-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    inventory_2
                  </span>
                  <span data-design-text-token="body-md">
                    Quantity: 15 pieces
                  </span>
                </p>
                <p
                  className="flex items-center gap-2 font-body text-body-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span data-design-text-token="body-md">
                    Best before: Today, 6 PM
                  </span>
                </p>
              </div>
            </div>
            <footer
              className="px-6 pb-6 pt-2"
            >
              <Link
                href="/food-hero-detail"
                className="w-full inline-flex items-center justify-center min-h-[52px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">View Details</span>
              </Link>
            </footer>
          </div>
        </article>

        {/* Card 3: Dal Rice */}
        <article
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between h-full"
        >
          <div>
            <img
              src={assetUrl('assets/images/dal-rice.jpg')}
              alt="Warm Dal Rice packed in clean meal containers"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 flex flex-col gap-3">
              <header className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-light-on-surface"
                  >
                    Dal Rice
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-light-on-surface-variant"
                  >
                    Food Hero: Annapurna Kitchen
                  </p>
                </div>
                <span
                  data-component-id="badge-status-fresh"
                  data-component-type="badge"
                  data-component-variant="success"
                  role="status"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-label-md"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span data-design-text-token="label-sm">Fresh</span>
                </span>
              </header>
              <div
                className="flex flex-col gap-2 text-light-on-surface-variant pt-1"
              >
                <p
                  className="flex items-center gap-2 font-body text-body-md"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span data-design-text-token="body-md">
                    BTM Layout, Bengaluru
                  </span>
                </p>
                <p
                  className="flex items-center gap-2 font-body text-body-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    inventory_2
                  </span>
                  <span data-design-text-token="body-md">
                    Quantity: 20 meals
                  </span>
                </p>
                <p
                  className="flex items-center gap-2 font-body text-body-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span data-design-text-token="body-md">
                    Best before: Today, 9 PM
                  </span>
                </p>
              </div>
            </div>
            <footer
              className="px-6 pb-6 pt-2"
            >
              <Link
                href="/food-hero-detail"
                className="w-full inline-flex items-center justify-center min-h-[52px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">View Details</span>
              </Link>
            </footer>
          </div>
        </article>
      </div>
    </section>

    {/* Section 5: Our Impact */}
    <section className="bg-light-surface-container border-y border-light-outline-variant py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
          >
            Our Impact
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant mt-1"
          >
            Community support across Bengaluru, Mumbai, Hyderabad, and Delhi.
          </p>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 shadow-sm flex items-center gap-5"
          >
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-light-primary-container text-light-on-primary-container shrink-0"
            >
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
              >
                volunteer_activism
              </span>
            </span>
            <div>
              <p
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums"
              >
                148
              </p>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-light-on-surface-variant"
              >
                NGOs registered
              </p>
            </div>
          </article>

          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 shadow-sm flex items-center gap-5"
          >
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-light-secondary text-light-on-secondary shrink-0"
            >
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
              >
                storefront
              </span>
            </span>
            <div>
              <p
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums"
              >
                392
              </p>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-light-on-surface-variant"
              >
                Food Heroes registered
              </p>
            </div>
          </article>

          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-6 shadow-sm flex items-center gap-5"
          >
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-light-info text-light-on-info shrink-0"
            >
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
              >
                rice_bowl
              </span>
            </span>
            <div>
              <p
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums"
              >
                18,450+
              </p>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-light-on-surface-variant"
              >
                Meals shared
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    {/* Section 6: Join MealMitra */}
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <div
        className="relative overflow-hidden bg-light-surface-container border border-light-outline-variant rounded-xl p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
      >
        <img
          src={assetUrl('assets/images/hero-ghibli-sharing.jpg')}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-light-surface-container/85"></div>
        <div className="relative z-10 max-w-2xl">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Every plate shared is a life touched.
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant mt-3 text-pretty"
          >
            Become part of a community that believes good food should never go to waste.
          </p>
        </div>
        <div
          className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto"
        >
          <Link
            href="/join"
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-7 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">Join as NGO</span>
          </Link>
          <Link
            href="/add-surplus-food"
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-7 py-3 rounded-md bg-light-secondary-strong text-light-on-secondary-strong font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-strong focus-visible:ring-offset-2 transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">Join as Food Hero</span>
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default Homepage;