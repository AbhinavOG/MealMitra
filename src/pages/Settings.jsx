import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { FiUser, FiMail, FiShield, FiSettings, FiLogOut } from 'react-icons/fi';

const Settings = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState(true);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSave = (e) => {
    e.preventDefault();
    setError('');
    // TODO: Implement settings save
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    // TODO: Implement password change
    alert('Password updated successfully');
  };

  return (
    <main class="flex-1 mm-page-enter">
      {/* Settings Section */}
      <section class="min-h-screen bg-light-surface-container">
        <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Profile Section */}
          <div class="mb-10">
            <h2
              data-design-text-token="display-sm"
              class="font-display text-display-sm-mobile md:text-display-md text-light-on-surface mb-6 flex items-center gap-2"
            >
              <span class="material-symbols-outlined text-lg" aria-hidden="true">
                person
              </span>
              Profile
            </h2>

            <form
              class="space-y-4"
              aria-label="Profile settings form"
            >
              <div>
                <label
                  data-design-text-token="label-md"
                  class="block text-label-md text-light-on-surface mb-2"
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
                  class="block text-label-md text-light-on-surface mb-2"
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
                  class="block text-label-md text-light-on-surface mb-2"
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
              class="font-display text-display-sm-mobile md:text-display-md text-light-on-surface mb-6 flex items-center gap-2"
            >
              <span class="material-symbols-outlined text-lg" aria-hidden="true">
                palette
              </span>
              Appearance
            </h2>

            <div class="space-y-4">
              <div>
                <label
                  data-design-text-token="label-md"
                  class="block text-label-md text-light-on-surface mb-2 flex items-center gap-2"
                >
                  Theme
                </label>
                <div class="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    class="rounded-md bg-light-primary text-light-on-primary px-4 py-2 text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    Light
                  </button>
                  <button
                    type="button"
                    class="rounded-md bg-light-secondary-strong text-light-on-secondary-strong px-4 py-2 text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-strong"
                    style={{ background: '#A9545E', color: '#FFFFFF' }}
                  >
                    Warm Minimal
                  </button>
                  <button
                    type="button"
                    class="rounded-md bg-light-surface text-light-on-surface px-4 py-2 text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-surface"
                    style={{ background: '#FFFBF3', color: '#4A372E' }}
                  >
                    System
                  </button>
                </div>
              </div>

              <div>
                <label
                  data-design-text-token="label-md"
                  class="block text-label-md text-light-on-surface mb-2 flex items-center gap-2"
                >
                  Notifications
                </label>
                <label
                  class="flex items-center gap-2 w-full rounded-md bg-light-surface border border-light-outline px-4 py-2"
                >
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                    class="rounded border-primary w-5 h-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  />
                  <span class="font-label text-label-md text-light-on-surface">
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
              class="font-display text-display-sm-mobile md:text-display-md text-light-on-surface mb-6 flex items-center gap-2"
            >
              <span class="material-symbols-outlined text-lg" aria-hidden="true">
                shield
              </span>
              Security
            </h2>

            <div class="space-y-4">
              <div>
                <label
                  data-design-text-token="label-md"
                  class="block text-label-md text-light-on-surface mb-2"
                >
                  Change Password
                </label>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleChangePassword(e);
                  }}
                  class="space-y-3"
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
                  <Button type="submit" class="w-full">
                    Update Password
                  </Button>
                </form>
              </div>

              <div>
                <label
                  data-design-text-token="label-md"
                  class="block text-label-md text-light-on-surface mb-2"
                >
                  Log Out
                </label>
                <Button
                  type="button"
                  class="w-full text-light-error hover:bg-light-error-container"
                  onClick={() => {
                    // TODO: Implement logout
                    navigate('/');
                  }}
                >
                  Log Out
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Settings;