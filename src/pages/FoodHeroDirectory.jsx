import { useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const FoodHeroDirectory = () => {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('all');
  const [area, setArea] = useState('all');

  const matches = (haystack, cardCity, cardArea) => {
    const query = search.toLowerCase().trim();
    return (
      (!query || haystack.includes(query)) &&
      (city === 'all' || cardCity === city) &&
      (area === 'all' || cardArea === area)
    );
  };

  return (
  <main className="flex-1 mm-page-enter">
    {/* Page Header */}
    <div className="relative overflow-hidden rounded-xl border border-light-outline-variant mb-8 px-4 sm:px-6 lg:px-8 py-8">
      <img
        src={assetUrl('assets/images/the-green-plate-hero.jpg')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-light-background/80"></div>
      <div className="relative z-10">
        <h1
          data-design-text-token="display-lg"
          className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface"
        >
          Food Heroes Near You
        </h1>
        <p
          data-design-text-token="body-lg"
          className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-prose"
        >
          Connect with organisations working to bring food to people in need.
        </p>
      </div>
    </div>

    {/* Search & Filters */}
    <section
      aria-label="Filter Food Heroes"
      className="bg-light-surface-container border border-light-outline-variant rounded-lg p-6 mb-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-6">
          <label
            data-component-id="input-field-icon"
            data-component-type="input-field"
            data-component-variant="with-icon"
            className="flex flex-col gap-2"
          >
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-on-surface"
            >
              Search Food Heroes
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-4 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="food-hero-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Food Hero name or neighbourhood..."
                className="w-full min-h-[52px] pl-12 pr-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface placeholder-light-on-surface-variant font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
              />
            </div>
          </label>
        </div>

        <div className="md:col-span-3">
          <label className="flex flex-col gap-2">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-on-surface"
            >
              City
            </span>
            <select
              id="food-hero-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-h-[52px] px-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
            >
              <option value="all">All Cities</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Delhi">Delhi</option>
            </select>
          </label>
        </div>

        <div className="md:col-span-3">
          <label className="flex flex-col gap-2">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-on-surface"
            >
              Area / Locality
            </span>
            <select
              id="food-hero-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full min-h-[52px] px-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
            >
              <option value="all">All Areas</option>
              <option value="Koramangala">Koramangala</option>
              <option value="Indiranagar">Indiranagar</option>
              <option value="Bandra">Bandra</option>
              <option value="Jubilee Hills">Jubilee Hills</option>
              <option value="Lajpat Nagar">Lajpat Nagar</option>
            </select>
          </label>
        </div>
      </div>
    </section>

    {/* Food Hero Grid */}
    <section
      aria-label="Food Hero Directory Listings"
    >
      <div
        id="food-hero-grid"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
      >
        {/* Food Hero Card 1: The Green Plate */}
        <article
          data-food-hero-card
          data-city="Bengaluru"
          data-area="Koramangala"
          data-search="the green plate koramangala bengaluru vegetable pulao"
          hidden={!matches('the green plate koramangala bengaluru vegetable pulao', 'Bengaluru', 'Koramangala')}
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between gap-5 h-full"
        >
          <div>
            <img
              src={assetUrl('assets/images/vegetable-pulao.jpg')}
              alt="Fresh Vegetable Pulao"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 flex flex-col gap-3">
              <header className="flex items-start gap-3">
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
                to="/food-hero-detail/1"
                className="w-full inline-flex items-center justify-center min-h-[52px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">View Details</span>
              </Link>
            </footer>
          </div>
        </article>

        {/* Food Hero Card 2: Sri Sai Mess */}
        <article
          data-food-hero-card
          data-city="Bengaluru"
          data-area="Indiranagar"
          data-search="sri sai mess indiranagar bengaluru chapati"
          hidden={!matches('sri sai mess indiranagar bengaluru chapati', 'Bengaluru', 'Indiranagar')}
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between gap-5 h-full"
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
                to="/food-hero-detail/2"
                className="w-full inline-flex items-center justify-center min-h-[52px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">View Details</span>
              </Link>
            </footer>
          </div>
        </article>

        {/* Food Hero Card 3: Annapurna Kitchen */}
        <article
          data-food-hero-card
          data-city="Bengaluru"
          data-area="BTM Layout"
          data-search="annapurna kitchen btm layout bengaluru dal rice"
          hidden={!matches('annapurna kitchen btm layout bengaluru dal rice', 'Bengaluru', 'BTM Layout')}
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between gap-5 h-full"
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
                to="/food-hero-detail/3"
                className="w-full inline-flex items-center justify-center min-h-[52px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">View Details</span>
              </Link>
            </footer>
          </div>
        </article>
      </div>
    </section>
  </main>
  );
};

export default FoodHeroDirectory;