import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import StatusBadge from '@/components/common/StatusBadge';

const AddSurplusFood = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('');
  const [foodHeroType, setFoodHeroType] = useState('meal');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !quantity || !expiry) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    // TODO: Implement add surplus food
    navigate('/food-hero-directory');
  };

  return (
    <main className="flex-1 mm-page-enter">
      {/* Add Surplus Food Section */}
      <section className="min-h-screen flex items-center justify-center bg-light-surface-container">
        <div className="bg-light-surface border border-light-outline-variant rounded-lg p-8 sm:p-12 max-w-md w-full">
          <h2
            data-design-text-token="display-md"
            className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface text-center mb-8"
          >
            Share Surplus Food
          </h2>

          {error && (
            <p
              className="bg-light-error-container text-light-on-error-container rounded-md p-3 mb-6 text-center"
            >
              {error}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            aria-label="Add surplus food form"
          >
            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
              </label>
              <Input
                id="food-title"
                placeholder="Vegetable Pulao"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="pr-20"
              />
            </div>

            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Description
              </label>
              <Input
                id="food-description"
                placeholder="Freshly cooked vegetable pulao, 25 meals"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Quantity
                </label>
                <Input
                  id="food-quantity"
                  placeholder="25 meals"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Best Before
                </label>
                <Input
                  id="food-expiry"
                  placeholder="Today, 8 PM"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Food Type
              </label>
              <div className="space-y-2">
                <label
                  className="flex items-center gap-2 rounded-md bg-light-surface border border-light-outline px-4 py-2"
                >
                  <input
                    type="radio"
                    name="food-type"
                    value="meal"
                    checked={foodHeroType === 'meal'}
                    onChange={() => setFoodHeroType('meal')}
                    className="rounded border-light-outline w-4 h-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  />
                  <span className="font-label text-label-md text-light-on-surface">Meal</span>
                </label>
                <label
                  className="flex items-center gap-2 rounded-md bg-light-surface border border-light-outline px-4 py-2"
                >
                  <input
                    type="radio"
                    name="food-type"
                    value="surplus"
                    checked={foodHeroType === 'surplus'}
                    onChange={() => setFoodHeroType('surplus')}
                    className="rounded border-light-outline w-4 h-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  />
                  <span className="font-label text-label-md text-light-on-secondary">Surplus</span>
                </label>
              </div>
            </div>

            <Button type="submit" className="w-full">
              Share Food
            </Button>
          </form>
          <p className="text-body-sm text-light-on-surface-variant text-center mt-6">
            Demo only — listings are not saved.
          </p>
        </div>
      </section>
    </main>
  );
};

export default AddSurplusFood;