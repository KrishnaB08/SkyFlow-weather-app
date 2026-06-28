import React from 'react';
import { LogIn } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm.jsx';
import Card from '../components/ui/Card.jsx';

const Login = () => (
  <Card className="w-full max-w-md p-8 md:p-10 flex flex-col gap-6">
    <div className="text-center flex flex-col items-center gap-2">
      <LogIn className="w-10 h-10 text-sunny-500" strokeWidth={1.5} />
      <h1 className="text-2xl font-bold text-text-primary">Welcome back</h1>
      <p className="text-sm text-text-secondary">Sign in to sync your saved cities</p>
    </div>
    <LoginForm />
  </Card>
);

export default Login;
