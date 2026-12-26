import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const Join = () => (
  <main className="flex-1 mm-page-enter">
    {/* Page Header */}
    <div className="mb-8">
      <h1
        data-design-text-token="display-lg"
        className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface"
      >
        Join MealMitra
      </h1>
      <p
        data-design-text-token="body-lg"
        className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-prose"
      >
        Choose your role to get started.
      </p>
    </div>

    {/* Role Selection */}
    <section className="bg-light-surface-container border border-light-outline-variant rounded-lg p-8 mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* NGO Role */}
        <article
          className="bg-light-surface border border-light-outline-variant rounded-lg p-6 text-center flex flex-col items-center gap-4 hover:bg-light-surface-container-high transition-[transform,background] duration-state-change cursor-pointer"
        >
          <span
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-primary-container text-light-on-primary-container text-3xl"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined" aria-hidden="true">volunteer_activism</span>
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            Become an NGO
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant"
          >
            Share surplus food from your kitchen, hostel, or community program with
            people who need it most.
          </p>
          <Link
            href="/ngo-sign-up"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Get Started →
          </Link>
        </article>

        {/* Food Hero Role */}
        <article
          className="bg-light-surface border border-light-outline-variant rounded-lg p-6 text-center flex flex-col items-center gap-4 hover:bg-light-surface-container-high transition-[transform,background] duration-state-change cursor-pointer"
        >
          <span
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-warning text-light-on-warning text-3xl"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined" aria-hidden="true">restaurant</span>
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            Become a Food Hero
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant"
          >
            Share surplus meals from your restaurant, hostel, or food business and
            help reduce food waste in your community.
          </p>
          <Link
            href="/add-surplus-food"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2 rounded-md bg-light-warning text-light-on-warning font-label text-label-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-warning"
          >
            Get Started →
          </Link>
        </article>

        {/* Volunteer Role */}
        <article
          className="bg-light-surface border border-light-outline-variant rounded-lg p-6 text-center flex flex-col items-center gap-4 hover:bg-light-surface-container-high transition-[transform,background] duration-state-change cursor-pointer"
        >
          <span
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-info text-light-on-info text-3xl"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined" aria-hidden="true">hands_help</span>
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            Volunteer
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant"
          >
            Connect with NGOs near you and volunteer to help distribute food to those
            in need.
          </p>
          <Link
            href="/ngo-directory"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2 rounded-md bg-light-info text-light-on-info font-label text-label-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-info"
          >
            Find NGOs →
          </Link>
        </article>
      </div>
    </section>

    {/* Community Food Banner */}
    <section className="relative overflow-hidden rounded-xl border border-light-outline-variant mb-12 px-6 sm:px-10 py-10">
      <img
        src={assetUrl('assets/images/idli-sambar.jpg')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-light-surface-container/85"></div>
      <div className="relative z-10 max-w-2xl">
        <h2
          data-design-text-token="headline-md"
          className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
        >
          Good meals deserve a second life
        </h2>
        <p
          data-design-text-token="body-lg"
          className="font-body text-body-lg text-light-on-surface-variant mt-2"
        >
          From a tray of idli sambar to a full meal, every shared plate brings a
          neighbour one step closer to a warm dinner.
        </p>
      </div>
    </section>

    {/* How It Works Section */}
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-8"
        >
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex-shrink-0"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                storefront
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Register Your Organization
              </h3>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-surface-variant"
              >
                Create your profile and list surplus food availability.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary text-light-on-secondary flex-shrink-0"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                schedule
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                List Available Food
              </h3>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-surface-variant"
              >
                Add meals with expiry times and quantities.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-info text-light-on-info flex-shrink-0"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                volunteer_activism
              </span>
            </span>
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Connect & Distribute
              </h3>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-surface-variant"
              >
                NGOs claim food, volunteers distribute, smiles are shared.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Join;