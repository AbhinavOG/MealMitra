import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

const Settings = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    // Demo only: no password change is performed
  };

  return (
    <main className="flex-1 mm-page-enter">
      {/* Settings Section */}
      <section className="min-h-screen bg-light-surface-container">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Profile Section */}
          <div className="mb-10">
            <h2
              data-design-text-token="display-sm"
              className="font-display text-display-sm-mobile md:text-display-md text-light-on-surface mb-6 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                person
              </span>
              Profile
            </h2>

            <form
              className="space-y-4"
              aria-label="Profile settings form"
            >
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Name
                </label>
                <Input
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
                  type="email"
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </form>
          </div>

          {/* Appearance Section */}
          <div>
            <h2
              data-design-text-token="display-sm"
              className="font-display text-display-sm-mobile md:text-display-md text-light-on-surface mb-6 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                palette
              </span>
              Appearance
            </h2>

            <div className="space-y-4">
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2 flex items-center gap-2"
                >
                  Theme
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled
                    title="Theme switching is disabled in this demo"
                    className="rounded-md bg-light-primary text-light-on-primary px-4 py-2 text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    Light
                  </button>
                  <button
                    type="button"
                    disabled
                    title="Theme switching is disabled in this demo"
                    className="rounded-md bg-light-secondary-strong text-light-on-secondary-strong px-4 py-2 text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-strong"
                    style={{ background: '#A9545E', color: '#FFFFFF' }}
                  >
                    Warm Minimal
                  </button>
                  <button
                    type="button"
                    disabled
                    title="Theme switching is disabled in this demo"
                    className="rounded-md bg-light-surface text-light-on-surface px-4 py-2 text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-surface"
                    style={{ background: '#FFFBF3', color: '#4A372E' }}
                  >
                    System
                  </button>
                </div>
                <p className="text-body-sm text-light-on-surface-variant mt-2">
                  Demo only — the Warm Minimal theme is fixed.
                </p>
              </div>

              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2 flex items-center gap-2"
                >
                  Notifications
                </label>
                <label
                  className="flex items-center gap-2 w-full rounded-md bg-light-surface border border-light-outline px-4 py-2"
                >
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                    className="rounded border-primary w-5 h-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  />
                  <span className="font-label text-label-md text-light-on-surface">
                    Enable notifications
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div>
            <h2
              data-design-text-token="display-sm"
              className="font-display text-display-sm-mobile md:text-display-md text-light-on-surface mb-6 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                shield
              </span>
              Security
            </h2>

            <div className="space-y-4">
              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Change Password
                </label>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleChangePassword(e);
                  }}
                  className="space-y-3"
                >
                  <Input
                    type="password"
                    placeholder="Current password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Input
                    type="password"
                    placeholder="New password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <Button type="submit" className="w-full">
                    Update Password
                  </Button>
                </form>
              </div>

              <div>
                <label
                  data-design-text-token="label-md"
                  className="block text-label-md text-light-on-surface mb-2"
                >
                  Log Out
                </label>
                <Button
                  type="button"
                  className="w-full text-light-error hover:bg-light-error-container"
                  onClick={() => {
                    // Demo only: return to homepage
                    navigate('/');
                  }}
                >
                  Log Out
                </Button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-body-sm text-light-on-surface-variant text-center mt-8">
          Demo only — settings and passwords are not saved.
        </p>
      </section>
    </main>
  );
};

export default Settings;