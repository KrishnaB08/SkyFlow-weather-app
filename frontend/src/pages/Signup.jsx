import React from 'react';
import { UserPlus } from 'lucide-react';
import SignupForm from '../components/auth/SignupForm.jsx';
import Card from '../components/ui/Card.jsx';

const Signup = () => (
  <Card className="w-full max-w-md p-8 md:p-10 flex flex-col gap-6">
    <div className="text-center flex flex-col items-center gap-2">
      <UserPlus className="w-10 h-10 text-sunny-500" strokeWidth={1.5} />
      <h1 className="text-2xl font-bold text-text-primary">Join SkyFlow</h1>
      <p className="text-sm text-text-secondary">Create your account in seconds</p>
    </div>
    <SignupForm />
  </Card>
);

export default Signup;
