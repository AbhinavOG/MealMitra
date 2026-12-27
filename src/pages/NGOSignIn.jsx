import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

const NGOSignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo-only flow: no authentication is performed
    setError('');
    navigate('/ngo-directory');
  };

  return (
    <main className="flex-1 mm-page-enter">
      {/* Sign In Section */}
      <section className="min-h-screen flex items-center justify-center bg-light-surface-container">
        <div className="bg-light-surface border border-light-outline-variant rounded-lg p-8 sm:p-12 max-w-md w-full">
          <h2
            data-design-text-token="display-md"
            className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface text-center mb-8"
          >
            Sign In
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
            aria-label="NGO sign in form"
          >
            <div>
              <label
                data-design-text-token="label-md"
                className="block text-label-md text-light-on-surface mb-2"
              >
                Email address
              </label>
              <Input
                id="ngo-email"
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
                Password
              </label>
              <Input
                id="ngo-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
          <p className="text-body-sm text-light-on-surface-variant text-center mt-6">
            Demo only — no sign-in or account check is performed.
          </p>

          <div className="text-center mt-6">
            <p
              className="text-label-sm text-light-on-surface-variant"
            >
              Don't have an account?
            </p>
            <Link
              to="/ngo-sign-up"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NGOSignIn;