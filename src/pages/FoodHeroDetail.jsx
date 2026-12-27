import { useParams } from 'react-router-dom';
import Button from '@/components/common/Button';
import StatusBadge from '@/components/common/StatusBadge';
import { assetUrl } from '../utils/assetUrl';

const FoodHeroDetail = () => {
  const { id } = useParams();

  // Mock data based on the ID
  const foodHeroData = {
    '1': {
      name: 'Vegetable Pulao',
      foodHero: 'The Green Plate',
      image: assetUrl('assets/images/vegetable-pulao.jpg'),
      quantity: '25 meals',
      bestBefore: 'Today, 8 PM',
      location: 'Koramangala, Bengaluru',
      description: 'Fresh surplus vegetable pulao prepared with organic vegetables and basmati rice. Ready for immediate collection.',
      contact: '+91 80 4123 7890',
    },
    '2': {
      name: 'Chapati',
      foodHero: 'Sri Sai Mess',
      image: assetUrl('assets/images/chapati-sabzi.jpg'),
      quantity: '15 pieces',
      bestBefore: 'Today, 6 PM',
      location: 'Indiranagar, Bengaluru',
      description: 'Freshly made whole-wheat chapatis stacked neatly. Warm and ready to serve.',
      contact: '+91 98450 22194',
    },
    '3': {
      name: 'Dal Rice',
      foodHero: 'Annapurna Kitchen',
      image: assetUrl('assets/images/dal-rice.jpg'),
      quantity: '20 meals',
      bestBefore: 'Today, 9 PM',
      location: 'BTM Layout, Bengaluru',
      description: 'Warm dal rice packed in clean meal containers. Nutritious and ready for distribution.',
      contact: '+91 40 2355 8120',
    },
  };

  const data = foodHeroData[id] || foodHeroData['1'];

  return (
    <main className="flex-1 mm-page-enter">
      {/* Page Header */}
      <div className="mb-8">
        <h1
          data-design-text-token="display-lg"
          className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface"
        >
          {data.name}
        </h1>
        <p
          data-design-text-token="body-lg"
          className="font-body text-body-lg text-light-on-surface-variant mt-2"
        >
          {data.foodHero}
        </p>
      </div>

      {/* Food Hero Image */}
      <section className="mb-8">
        <img
          src={data.image}
          alt={data.name}
          className="w-full rounded-lg aspect-[4/3] object-cover mb-6"
          loading="lazy"
        />
      </section>

      {/* Food Details Section */}
      <section className="bg-light-surface-container border border-light-outline-variant rounded-lg p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Details */}
          <div>
            <h2
              data-design-text-token="headline-md"
              className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface mb-6"
            >
              Details
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-light-on-surface-variant mb-1"
                >
                  Quantity
                </p>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface"
                >
                  {data.quantity}
                </p>
              </div>
              <div>
                <p
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-light-on-surface-variant mb-1"
                >
                  Best Before
                </p>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface"
                >
                  {data.bestBefore}
                </p>
              </div>
            </div>

            <div>
              <p
                data-design-text-token="label-md"
                className="font-label text-label-md text-light-on-surface-variant mb-1"
              >
                Location
                </p>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface"
                >
                  {data.location}
                </p>
              </div>

            <div className="mt-6">
              <p
                data-design-text-token="label-md"
                className="font-label text-label-md text-light-on-surface-variant mb-1"
              >
                Description
              </p>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface"
              >
                {data.description}
              </p>
            </div>

            {/* Status Badge */}
            <div className="mt-6">
              <p
                data-design-text-token="label-md"
                className="font-label text-label-md text-light-on-surface-variant mb-2"
              >
                Status
              </p>
              <StatusBadge
                variant={data.name === 'Chapati' ? 'warning' : 'success'}
                data-design-text-token="label-sm"
              >
                {data.name === 'Chapati' ? 'Hurry' : 'Fresh'}
              </StatusBadge>
            </div>
          </div>

          {/* Right Column: Action */}
          <div>
            <h2
              data-design-text-token="headline-md"
              className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface mb-6"
            >
              Action
            </h2>

            <div className="space-y-3">
              <Button
                variant="primary"
                data-design-text-token="label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  volunteer_activism
                </span>
                <span data-design-text-token="label-lg">Claim This Food</span>
              </Button>

              <Button
                variant="secondary"
                data-design-text-token="label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  schedule
                </span>
                <span data-design-text-token="label-lg">Schedule Collection</span>
              </Button>
              <p className="text-body-sm text-light-on-surface-variant">
                Demo only — collection requests are not sent.
              </p>
            </div>

            {/* Contact Info */}
            <div className="pt-6 border-t border-light-outline-variant">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface mb-4"
              >
                Contact
              </h3>

              <div className="grid grid-cols-2 gap-3 text-light-on-surface-variant">
                <div>
                  <p
                    className="font-body text-body-md mb-1"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      phone
                    </span>
                    <span>{data.contact}</span>
                  </p>
                </div>
                <div>
                  <p
                    className="font-body text-body-md mb-1"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <span>{data.location}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FoodHeroDetail;