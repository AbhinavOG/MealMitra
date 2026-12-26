import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const NGODirectory = () => {
  const [ngos, setNgos] = useState([
    {
      id: 1,
      name: 'Asha Kiran Foundation',
      city: 'Bengaluru',
      area: 'Koramangala',
      description:
        'Collects freshly cooked vegetarian meals daily for community shelters and senior care homes.',
      phone: '+91 80 4123 7890',
      address: '14, 4th Block, Koramangala, Bengaluru 560034',
      status: 'Fresh',
    },
    {
      id: 2,
      name: 'Seva Bharati Trust',
      city: 'Bengaluru',
      area: 'Indiranagar',
      description:
        'Volunteer-led food rescue network distributing evening meals to construction worker families.',
      phone: '+91 98450 22194',
      address: '88, 12th Main, HAL 2nd Stage, Indiranagar',
      status: 'Available Soon',
    },
    {
      id: 3,
      name: 'Roti Bank Mumbai',
      city: 'Mumbai',
      area: 'Bandra West',
      description:
        'Dedicated pickup vans collecting surplus food from caterers and restaurants across Mumbai.',
      phone: '+91 22 2640 5511',
      address: '22 Chapel Road, Bandra West, Mumbai 400050',
      status: 'Hurry',
    },
    {
      id: 4,
      name: 'Sahaya Anna Care',
      city: 'Hyderabad',
      area: 'Jubilee Hills',
      description:
        'Partnering with hostels and community halls to serve warm meals to hospital visitors.',
      phone: '+91 40 2355 8120',
      address: 'Road No. 36, Jubilee Hills, Hyderabad 500033',
      status: 'Fresh',
    },
    {
      id: 5,
      name: 'Uday Care Kitchen',
      city: 'Delhi',
      area: 'Lajpat Nagar',
      description:
        'Evening food collection and warm meal distribution for night shelters across South Delhi.',
      phone: '+91 11 2981 4409',
      address: 'Block K-12, Lajpat Nagar II, New Delhi 110024',
      status: 'Expired',
    },
  ]);

  useEffect(() => {
    // Filter state
    const filterNgos = () => {
      const searchInput = document.getElementById('ngo-search');
      const citySelect = document.getElementById('ngo-city');
      const areaSelect = document.getElementById('ngo-area');
      const cards = document.querySelectorAll('[data-ngo-card]');
      const emptyBox = document.getElementById('ngo-empty');

      let q = (searchInput?.value || '').toLowerCase().trim();
      const city = citySelect?.value;
      const area = areaSelect?.value;
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardQ = card.getAttribute('data-search')?.toLowerCase() || '';
        const matchSearch = !q || cardQ.indexOf(q) !== -1;
        const matchCity = city === 'all' || card.getAttribute('data-city') === city;
        const matchArea = area === 'all' || card.getAttribute('data-area') === area;

        if (matchSearch && matchCity && matchArea) {
          card.removeAttribute('hidden');
          visibleCount++;
        } else {
          card.setAttribute('hidden', '');
        }
      });

      if (visibleCount === 0 && emptyBox) {
        emptyBox.removeAttribute('hidden');
      } else if (emptyBox) {
        emptyBox.setAttribute('hidden', '');
      }
    };

    const searchInput = document.getElementById('ngo-search');
    const citySelect = document.getElementById('ngo-city');
    const areaSelect = document.getElementById('ngo-area');

    if (searchInput) searchInput.addEventListener('input', filterNgos);
    if (citySelect) citySelect.addEventListener('change', filterNgos);
    if (areaSelect) areaSelect.addEventListener('change', filterNgos);
  }, []);

  return (
    <main className="flex-1 mm-page-enter">
      {/* Page Header */}
      <div className="mb-8">
        <h1
          data-design-text-token="display-lg"
          className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface"
        >
          Find NGOs Near You
        </h1>
        <p
          data-design-text-token="body-lg"
          className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-prose"
        >
          Connect with organisations working to bring food to people in need.
        </p>
      </div>

      {/* Search & Filters */}
      <section
        aria-label="Filter NGOs"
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
                Search NGOs
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-4 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="ngo-search"
                  type="search"
                  placeholder="Search by NGO name or neighbourhood..."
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
                id="ngo-city"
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
                id="ngo-area"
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

      {/* NGO Grid */}
      <section
        aria-label="NGO Directory Listings"
      >
        <div
          id="ngo-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {ngos.map((ngo) => (
            <article
              key={ngo.id}
              data-ngo-card
              data-city={ngo.city}
              data-area={ngo.area}
              data-search={ngo.name.toLowerCase() + ' ' + ngo.area.toLowerCase() + ' ' + ngo.description.toLowerCase()}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="bg-light-surface-container border border-light-outline-variant rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow] duration-card-hover flex flex-col justify-between gap-5 h-full"
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-headline text-title-lg"
                    aria-hidden="true"
                  >
                    {ngo.name.substring(0, 2)}
                  </div>
                  <div>
                    <h2
                      data-design-text-token="title-lg"
                      className="font-title text-title-lg text-light-on-surface"
                    >
                      {ngo.name}
                    </h2>
                    <p
                      data-design-text-token="label-md"
                      className="font-label text-label-md text-light-on-primary-container"
                    >
                      {ngo.area}, {ngo.city}
                    </p>
                  </div>
                </header>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {ngo.description}
                </p>
                <div
                  className="flex flex-col gap-2 text-light-on-surface-variant border-t border-light-outline-variant pt-3"
                >
                  <p
                    className="flex items-start gap-2 font-body text-body-md"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      home
                    </span>
                    <span data-design-text-token="body-md">
                      {ngo.address}
                    </span>
                  </p>
                  <p
                    className="flex items-center gap-2 font-body text-body-md tabular-nums"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <span data-design-text-token="body-md">
                      {ngo.phone}
                    </span>
                  </p>
                </div>
              </div>
              <footer
                className="grid grid-cols-2 gap-3 pt-2"
              >
                <button
                  type="button"
                  className="min-h-[48px] px-4 py-2 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span data-design-text-token="label-md">View Details</span>
                </button>
                <button
                  type="button"
                  className="min-h-[48px] px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span data-design-text-token="label-md">Connect</span>
                </button>
              </footer>
            </article>
          ))}
        </div>

        {/* Empty State */}
        <div
          id="ngo-empty"
          hidden
          className="bg-light-surface-container border border-light-outline-variant rounded-xl p-12 text-center max-w-xl mx-auto my-8 flex flex-col items-center gap-4"
        >
          <span
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-surface text-light-primary border border-light-outline-variant"
          >
            <span
              className="material-symbols-outlined text-headline-md"
              aria-hidden="true"
            >
              search_off
            </span>
          </span>
          <h2
            data-design-text-token="title-lg"
            className="font-title text-title-lg text-light-on-surface"
          >
            No NGOs found matching your search.
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant"
          >
            Try selecting another city or clearing your search filters.
          </p>
          <button
            id="ngo-reset"
            type="button"
            className="min-h-[52px] px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span data-design-text-token="label-lg">Reset Filters</span>
          </button>
        </div>
      </section>
    </main>
  );
};

export default NGODirectory;