import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

const NGOSignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [area, setArea] = useState('Koramangala');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    // TODO: Implement NGO sign up
    navigate('/ngo-directory');
  };

  return (
    <main className="flex-1 mm-page-enter">
      {/* Sign Up Section */}
      <section className="min-h-screen flex items-center justify-center bg-light-surface-container">
        <div className="bg-light-surface border border-light-outline-variant rounded-lg p-8 sm:p-12 max-w-md w-full">
          <h2
            data-design-text-token="display-md"
            className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface text-center mb-8"
          >
            Create Account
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
            aria-label="NGO sign up form"
          >
            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Organization Name
              </label>
              <Input
                id="org-name"
                placeholder="Asha Kiran Foundation"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Email address
              </label>
              <Input
                id="org-email"
                type="email"
                placeholder="ngo@foundation.example"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Phone Number
              </label>
              <Input
                id="org-phone"
                placeholder="+91 80 4123 7890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  City
                </label>
                <select
                  id="org-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full min-h-[52px] px-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Delhi">Delhi</option>
                </select>
              </div>
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Area / Locality
                </label>
                <select
                  id="org-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full min-h-[52px] px-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                >
                  <option value="Koramangala">Koramangala</option>
                  <option value="Indiranagar">Indiranagar</option>
                  <option value="Bandra">Bandra</option>
                  <option value="Jubilee Hills">Jubilee Hills</option>
                  <option value="Lajpat Nagar">Lajpat Nagar</option>
                </select>
              </div>
            </div>

            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Password
              </label>
              <Input
                id="org-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Confirm Password
              </label>
              <Input
                id="org-confirm-password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>
          <p className="text-body-sm text-light-on-surface-variant text-center mt-6">
            Demo only — details are not saved.
          </p>

          <div className="text-center mt-6">
            <p
              className="text-label-sm text-light-on-surface-variant"
            >
              Already have an account?
            </p>
            <Link
              to="/ngo-sign-in"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NGOSignUp;