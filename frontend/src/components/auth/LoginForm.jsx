import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import InputField from '../ui/InputField.jsx';
import Button from '../ui/Button.jsx';

export const LoginForm = ({ onSuccess }) => {
  const { loginUser } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    const res = await loginUser(email, password);
    setLoading(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      navigate('/dashboard');
    } else {
      setError(res.message || 'Invalid credentials');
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
        label="Email Address"
        id="login-email"
        type="email"
        placeholder="name@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <InputField
        label="Password"
        id="login-password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <Button
        type="submit"
        disabled={loading}
        className="w-full mt-2 py-3 flex items-center justify-center gap-2"
      >
        <LogIn className="w-4 h-4" />
        {loading ? 'Logging in...' : 'Log In'}
      </Button>

      <p className="text-center text-sm text-slate-500 dark:text-slate-450 mt-2">
        Don't have an account?{' '}
        <Link to="/signup" className="text-emerald-600 hover:underline font-semibold dark:text-emerald-450">
          Sign up free
        </Link>
      </p>
    </form>
  );
};

export default LoginForm;
