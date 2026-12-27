import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('ngo');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    // TODO: Implement sign up
    if (role === 'ngo') {
      navigate('/ngo-sign-in');
    } else {
      navigate('/add-surplus-food');
    }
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
            aria-label="Sign up form"
          >
            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Full Name
              </label>
              <Input
                id="full-name"
                placeholder="Abhinav Kumar"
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
                id="sign-up-email"
                type="email"
                placeholder="abhinav@example.com"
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
                id="sign-up-phone"
                placeholder="+91 98765 43210"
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
                  Role
                </label>
                <select
                  id="sign-up-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full min-h-[52px] px-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                >
                  <option value="ngo">I'm an NGO</option>
                  <option value="food-hero">I'm a Food Hero</option>
                </select>
              </div>
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Location
                </label>
                <select
                  id="sign-up-location"
                  className="w-full min-h-[52px] px-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Delhi">Delhi</option>
                </select>
              </div>
            </div>

            <Button type="submit" className="w-full">
              Continue
            </Button>
          </form>
          <p className="text-body-sm text-light-on-surface-variant text-center mt-6">
            Demo only — details are not saved.
          </p>
        </div>
      </section>
    </main>
  );
};

export default SignUp;