import React, { useState, useContext } from 'react';
import { Settings as SettingsIcon, AlertCircle, CheckCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext.jsx';
import InputField from '../components/ui/InputField.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';

const Settings = () => {
  const { user, updateProfileUser } = useContext(AuthContext);
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const res = await updateProfileUser({ username, email });
    setLoading(false);

    if (res.success) {
      setSuccess('Profile updated successfully.');
    } else {
      setError(res.message || 'Failed to update profile.');
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <section className="flex items-center gap-3">
        <SettingsIcon className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Settings</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account details</p>
        </div>
      </section>

      <Card>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-sm font-medium">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <InputField
          label="Username"
          id="settings-username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <InputField
          label="Email Address"
          id="settings-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Button type="submit" disabled={loading} className="w-full py-3 mt-2">
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      </form>
      </Card>
    </div>
  );
};

export default Settings;
