import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import InputField from '../ui/InputField.jsx';
import Button from '../ui/Button.jsx';

export const SignupForm = ({ onSuccess }) => {
  const { registerUser } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    const res = await registerUser(username, email, password);
    setLoading(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      navigate('/dashboard');
    } else {
      setError(res.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm font-medium">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <InputField
        label="Username"
        id="signup-username"
        type="text"
        placeholder="johndoe"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <InputField
        label="Email Address"
        id="signup-email"
        type="email"
        placeholder="name@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <InputField
        label="Password"
        id="signup-password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <InputField
        label="Confirm Password"
        id="signup-confirm-password"
        type="password"
        placeholder="••••••••"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
      />

      <Button
        type="submit"
        disabled={loading}
        className="w-full mt-2 py-3 flex items-center justify-center gap-2"
      >
        <UserPlus className="w-4 h-4" />
        {loading ? 'Creating Account...' : 'Create Account'}
      </Button>

      <p className="text-center text-sm text-slate-500 dark:text-slate-450 mt-2">
        Already have an account?{' '}
        <Link to="/login" className="text-emerald-600 hover:underline font-semibold dark:text-emerald-450">
          Log in instead
        </Link>
      </p>
    </form>
  );
};

export default SignupForm;
